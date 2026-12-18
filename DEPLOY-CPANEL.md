# Deploying Rodezweb to cPanel

The site is two parts that both live in your cPanel `public_html`:

| Part | Source in this repo | On the server |
|---|---|---|
| React website + admin panel | `Frontend/` | `public_html/` (index.html, assets/) |
| PHP API (replaces the Node backend) | `Backend-PHP/api/` | `public_html/api/` |
| Uploaded blog/hero images | `Admin-Panel/uploads/` | `public_html/uploads/` |
| Candidate résumés (private) | `Admin-Panel/private_uploads/resumes/` | `public_html/api/storage/resumes/` (blocked from the web) |

The site and the API share one domain (`https://yourdomain.com` and `https://yourdomain.com/api`), so there are no CORS or cookie problems. **No Node.js is needed on the server.**

---

## 1. Build the upload package (on your PC)

```
node build-cpanel.mjs
```

This creates:

- `deploy/public_html/`: everything that goes into `public_html`
- `deploy/public_html.zip`: the same, zipped
- `deploy/database.sql`: your local tables **and data** (blogs, jobs, applications, admin account)

Options: `--no-data` gives empty tables only. `--skip-build` reuses the last React build.

> `deploy/` contains your database and résumés. It is git-ignored; don't share it.

## 2. Create the database (cPanel)

1. **cPanel → MySQL® Databases**
   - Create a database, e.g. `rodezweb`. cPanel names it `cpuser_rodezweb`.
   - Create a user with a strong password, e.g. `cpuser_dbuser`.
   - **Add User To Database** → tick **ALL PRIVILEGES**.
2. **cPanel → phpMyAdmin** → click the new database on the left → **Import** → choose `deploy/database.sql` → **Import**.

## 3. Upload the files

1. **cPanel → File Manager → public_html**. Delete the host's default `index.html` / `default.html` if there is one.
2. **Upload** `deploy/public_html.zip`, then right-click it → **Extract** into `/public_html`. Delete the zip afterwards.
3. Click **Settings** (top right) → tick **Show Hidden Files (dotfiles)**. You should now see `.htaccess` in `public_html`, `public_html/api` and `public_html/uploads`.

## 4. Create `api/config.php`

In `public_html/api/`, copy `config.example.php` to `config.php` and edit it:

```php
'environment' => 'production',
'db' => [
    'host' => 'localhost',
    'port' => 3306,
    'name' => 'cpuser_rodezweb',   // from step 2
    'user' => 'cpuser_dbuser',
    'password' => 'the password from step 2',
],
'jwt_secret' => 'paste a long random string, 64+ characters',
```

To make a `jwt_secret`, run this on your PC:
`node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`

**Contact form emails:** messages go to `contact_email` and are sent from `mail_from` (both `info@rodezweb.com` unless you change them). That mailbox must exist in cPanel → **Email Accounts**, or the emails may be blocked or land in spam. Every message is also saved under **Messages** in the admin panel.

## 5. PHP settings (cPanel)

- **MultiPHP Manager**: choose **PHP 8.1 or newer** for the domain (7.4 is the minimum).
- **Select PHP Version → Extensions**: make sure `pdo_mysql` is on. Turn on `zip` so the job-application export is a real `.xlsx` (without it you get a `.csv`). `intl` is optional.
- Upload limits are set by `api/.user.ini` (8 MB). Changes there can take up to 5 minutes to apply.

## 6. SSL and HTTPS

1. **cPanel → SSL/TLS Status** → run **AutoSSL** if the domain has no certificate yet.
2. When `https://yourdomain.com` works, open `public_html/.htaccess` and remove the `#` from the three "Force HTTPS" lines.

## 7. Check it works

| Open | Expect |
|---|---|
| `https://yourdomain.com/api/health` | `{"status":"ok"}` |
| `https://yourdomain.com/api/blogs` | your published posts as JSON |
| `https://yourdomain.com/blog` | blog page with posts and images |
| `https://yourdomain.com/admin` | admin login |
| `https://yourdomain.com/api/config.php` | **403 Forbidden** (must not show anything) |

## Admin login

`database.sql` copies the admin accounts from your local database, with the same email and password. **Change the password after the first login.**

If you don't know that password, or you imported with `--no-data`:

1. In phpMyAdmin, empty the `admins` table.
2. In `api/config.php`, set `'install_key' => 'some-random-words'` and fill in `first_admin` (name, email, password).
3. Open `https://yourdomain.com/api/install?key=some-random-words` once. It creates any missing tables and that admin.
4. Set `'install_key' => ''` again (an empty key disables the installer).

## Updating the site later

- **Frontend or PHP changed:** run `node build-cpanel.mjs --no-data`, then upload and overwrite only what changed: `index.html` + `assets/` for the frontend, `api/` files for the backend. **Never overwrite** `api/config.php`, `uploads/` or `api/storage/`: those hold live data.
- **Don't import `database.sql` again** on a live site. It replaces the live tables (and everything posted on the live admin) with your local copy.

## Troubleshooting

| Symptom | Fix |
|---|---|
| `/blog` or `/admin` shows 404 on refresh | `public_html/.htaccess` is missing. Turn on "Show Hidden Files" and re-upload it. |
| API says "api/config.php is missing" | Step 4. |
| "Something went wrong on the server." | Check database name, user and password in `config.php`, and that the user was added to the database. Details are in `public_html/api/error_log`. |
| Image upload fails or says "too large" | Wait 5 minutes after the first upload (`.user.ini`), or raise `upload_max_filesize` in **MultiPHP INI Editor**. |
| Logged out right after logging in | Open the site with the exact domain you use everywhere (with or without `www`), over HTTPS. |
| Site on a different domain than the API | Add that domain to `allowed_origins` and set `cookie_samesite` to `none` in `config.php` (needs HTTPS). |

## Local development

Nothing changes locally: `npm run dev` in `Frontend/` still talks to the Node backend on `http://localhost:5000`. The live build uses `Frontend/.env.production` (`VITE_API_URL=/api`) instead.
