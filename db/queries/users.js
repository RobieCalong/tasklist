import db from "#db/client";
import bcrypt from "bcrypt";

export async function createUser(username, password) {
  const sql = `
    INSERT INTO users (username, password) VALUES ($1, $2) RETURNING *
    `;

  const saltRounds = 10;
  const hashPassword = await bcrypt.hash(password, saltRounds);

  const {
    rows: [user],
  } = await db.query(sql, [username, hashPassword]);
  return user;
}
