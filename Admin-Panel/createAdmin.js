// import "dotenv/config";

// import bcrypt from "bcrypt";
// import mysql from "mysql2/promise";

// async function createAdmin() {
//   let connection;

//   try {
//     connection = await mysql.createConnection({
//       host: process.env.DB_HOST,
//       user: process.env.DB_USER,
//       password: process.env.DB_PASSWORD,
//       database: process.env.DB_NAME,
//     });

//     const name = process.env.ADMIN_NAME;
//     const email = process.env.ADMIN_EMAIL;
//     const password = process.env.ADMIN_PASSWORD;

//     // Generate secure password hash
//     const passwordHash = await bcrypt.hash(password, 12);

//     // Insert admin into database
//     const sql = `
//       INSERT INTO admins (name, email, password_hash)
//       VALUES (?, ?, ?)
//       ON DUPLICATE KEY UPDATE
//         name = VALUES(name),
//         password_hash = VALUES(password_hash),
//         updated_at = CURRENT_TIMESTAMP
//     `;

//     await connection.execute(sql, [name, email, passwordHash]);

//     console.log("Admin created/updated successfully!");

//   } catch (error) {
//     console.error("Error creating admin:", error);
//   } finally {
//     if (connection) await connection.end();
//   }
// }

// createAdmin();
