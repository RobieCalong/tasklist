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

export async function getUserByUsername(username) {
  const sql = `
    SELECT * FROM users WHERE username = $1
    `;
  const {
    rows: [user],
  } = await db.query(sql, [username]);
  return user;
}

export async function getUserById(id) {
  const sql = `
  SELECT * FROM users WHERE id = $1
  `;
  const {
    rows: [user],
  } = await db.query(sql, [id]);
  return user;
}

export async function getUserIdByTaskId(id) {
  const sql = `
  SELECT tasks.user_id FROM tasks WHERE tasks.id = $1
  `
  const {rows: [userId]} = await db.query(sql, [id])
  return userId
}