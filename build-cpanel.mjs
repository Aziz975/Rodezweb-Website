#!/usr/bin/env node
/*
 * Builds everything you upload to cPanel:
 *
 *   deploy/
 *     public_html/            -> contents go into your cPanel public_html
 *       index.html, assets/   (React build)
 *       .htaccess             (React routes)
 *       api/                  (PHP backend)
 *       uploads/              (blog + hero images)
 *     public_html.zip         (the same folder zipped, for cPanel File Manager -> Extract)
 *     database.sql            (tables + your local data, ready for phpMyAdmin -> Import)
 *
 * Run from the project root:   node build-cpanel.mjs
 * Options:  --skip-build   reuse the existing Frontend/dist
 *           --no-data      database.sql with empty tables only (no local blogs/jobs/admins)
 */
import { execSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const args = new Set(process.argv.slice(2));
const OUT = path.join(ROOT, "deploy");
const PUB = path.join(OUT, "public_html");

const step = (msg) => console.log(`\n> ${msg}`);
const copy = (from, to, filter) => {
  if (!fs.existsSync(from)) return false;
  fs.cpSync(from, to, { recursive: true, filter });
  return true;
};

// 1. React build (uses Frontend/.env.production -> VITE_API_URL=/api)
if (!args.has("--skip-build")) {
  step("Building the React frontend");
  execSync("npm run build", { cwd: path.join(ROOT, "Frontend"), stdio: "inherit" });
}
const dist = path.join(ROOT, "Frontend", "dist");
if (!fs.existsSync(path.join(dist, "index.html"))) {
  console.error("Frontend/dist/index.html not found. Run without --skip-build.");
  process.exit(1);
}

// 2. Fresh deploy folder
step("Assembling deploy/public_html");
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(PUB, { recursive: true });
copy(dist, PUB);

// 3. PHP API (never ship local rate-limit files; config.php only if you made one)
const apiSrc = path.join(ROOT, "Backend-PHP", "api");
copy(apiSrc, path.join(PUB, "api"), (src) => {
  const rel = path.relative(apiSrc, src).split(path.sep).join("/");
  return !/^storage\/(ratelimit|resumes)\/(?!\.gitkeep$)./.test(rel);
});
const hasConfig = fs.existsSync(path.join(apiSrc, "config.php"));

// 4. Images and résumés from the old Node backend
copy(path.join(ROOT, "Backend-PHP", "uploads"), path.join(PUB, "uploads"));
copy(path.join(ROOT, "Admin-Panel", "uploads"), path.join(PUB, "uploads"));
copy(
  path.join(ROOT, "Admin-Panel", "private_uploads", "resumes"),
  path.join(PUB, "api", "storage", "resumes")
);
for (const d of ["blogs", "hero"]) fs.mkdirSync(path.join(PUB, "uploads", d), { recursive: true });

// 5. database.sql
step("Writing deploy/database.sql");
const schema = fs.readFileSync(path.join(apiSrc, "lib", "schema.sql"), "utf8");
let dbFile = "schema only (empty tables)";
let sql = schema;

if (!args.has("--no-data")) {
  const dump = dumpLocalDatabase();
  if (dump) {
    sql = dump;
    dbFile = "your local tables AND data";
  }
}
fs.writeFileSync(path.join(OUT, "database.sql"), sql);

// 6. Zip
step("Zipping deploy/public_html.zip");
const zip = path.join(OUT, "public_html.zip");
let zipped = false;
if (process.platform === "win32") {
  // Windows' own tar (bsdtar) writes real zips with "/" paths and keeps .htaccess files.
  // (PowerShell's zip uses "\" paths, which break when extracted on a Linux server.)
  const tar = path.join(process.env.SystemRoot || "C:\\Windows", "System32", "tar.exe");
  zipped = spawnSync(tar, ["-a", "-cf", zip, "."], { cwd: PUB, stdio: "inherit" }).status === 0;
} else {
  zipped = spawnSync("zip", ["-qr", zip, "."], { cwd: PUB, stdio: "inherit" }).status === 0;
}

console.log(`
Done.
  deploy/public_html/      upload the CONTENTS of this folder into cPanel public_html
  deploy/public_html.zip   ${zipped ? "same thing zipped (upload, then Extract in File Manager)" : "NOT created (zip tool failed)"}
  deploy/database.sql      ${dbFile}: import in phpMyAdmin
  api/config.php           ${hasConfig ? "included from Backend-PHP/api/config.php: CHECK it has the LIVE database details" : "NOT included: create it on the server from api/config.example.php"}
See DEPLOY-CPANEL.md for the full steps.`);

// ---------------------------------------------------------------------------

// Dumps the local MySQL database using the credentials in Admin-Panel/.env.
function dumpLocalDatabase() {
  const envFile = path.join(ROOT, "Admin-Panel", ".env");
  if (!fs.existsSync(envFile)) {
    console.log("  Admin-Panel/.env not found: writing schema only.");
    return null;
  }
  const env = {};
  for (const line of fs.readFileSync(envFile, "utf8").split(/\r?\n/)) {
    const m = /^\s*([A-Z_][A-Z0-9_]*)\s*=\s*(.*)\s*$/.exec(line);
    if (m) env[m[1]] = m[2].replace(/^(['"])(.*)\1$/, "$2");
  }

  const candidates = ["mysqldump"];
  const base = "C:\\Program Files\\MySQL";
  if (fs.existsSync(base)) {
    for (const d of fs.readdirSync(base)) candidates.push(path.join(base, d, "bin", "mysqldump.exe"));
  }

  for (const bin of candidates) {
    const r = spawnSync(
      bin,
      [
        `--host=${env.DB_HOST || "localhost"}`,
        `--port=${env.DB_PORT || 3306}`,
        `--user=${env.DB_USER || "root"}`,
        "--single-transaction",
        "--no-tablespaces",
        "--skip-triggers",
        "--set-gtid-purged=OFF",
        "--default-character-set=utf8mb4",
        "--skip-comments",
        env.DB_NAME || "rodezweb",
      ],
      // Password via environment, so it never appears in the process list
      { env: { ...process.env, MYSQL_PWD: env.DB_PASSWORD || "" }, encoding: "utf8", maxBuffer: 512 * 1024 * 1024 }
    );
    if (r.error) continue; // binary not found, try the next one
    if (r.status !== 0) {
      console.log(`  mysqldump failed (${(r.stderr || "").trim()}): writing schema only.`);
      return null;
    }
    console.log(`  Dumped local database "${env.DB_NAME}" with ${bin}`);
    // cPanel usually runs MariaDB, which doesn't know MySQL 8's default collation
    return r.stdout
      .replace(/utf8mb4_0900_ai_ci/g, "utf8mb4_unicode_ci")
      .replace(/\/\*!50013 DEFINER=[^*]*\*\//g, "")
      .replace(/DEFINER=`[^`]*`@`[^`]*`/g, "");
  }
  console.log("  mysqldump not found: writing schema only.");
  return null;
}
