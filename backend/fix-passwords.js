/**
 * Run this once to fix the password hashes in the database.
 * Usage:  node fix-passwords.js
 * Run from inside the meridian-server folder after npm install.
 */

require("dotenv").config();
const bcrypt = require("bcryptjs");
const db     = require("./config/db");

async function main() {
  console.log("Generating correct bcrypt hashes...");

  const adminHash = await bcrypt.hash("Admin@1234", 10);
  const userHash  = await bcrypt.hash("password",   10);

  // Update admin
  await db.query(
    "UPDATE users SET password = ? WHERE email = ?",
    [adminHash, "admin@meridian.travel"]
  );
  console.log("✓ admin@meridian.travel  →  Admin@1234");

  // Update all regular users
  const users = [
    "renata@example.com",
    "daniel@example.com",
    "priya@example.com",
    "marco@example.com",
  ];

  for (const email of users) {
    await db.query("UPDATE users SET password = ? WHERE email = ?", [userHash, email]);
    console.log("✓", email, " →  password");
  }

  console.log("\nAll passwords updated. You can now log in.");
  process.exit(0);
}

main().catch((err) => {
  console.error("Error:", err.message);
  process.exit(1);
});