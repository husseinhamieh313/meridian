/**
 * Standalone hash generator — no DB connection needed.
 * Run inside your backend folder: node generate-hash.js
 */
const bcrypt = require("bcryptjs");

async function main() {
  const adminHash = await bcrypt.hash("Admin@1234", 10);
  const userHash  = await bcrypt.hash("password", 10);

  console.log("\n--- COPY THE SQL BELOW INTO phpMyAdmin > SQL tab ---\n");
  console.log(`UPDATE users SET password = '${adminHash}' WHERE email = 'admin@meridian.travel';`);
  console.log(`UPDATE users SET password = '${userHash}' WHERE email = 'renata@example.com';`);
  console.log(`UPDATE users SET password = '${userHash}' WHERE email = 'daniel@example.com';`);
  console.log(`UPDATE users SET password = '${userHash}' WHERE email = 'priya@example.com';`);
  console.log(`UPDATE users SET password = '${userHash}' WHERE email = 'marco@example.com';`);
  console.log("\n--- END ---\n");
}

main();