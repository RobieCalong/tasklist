import db from "#db/client";

export async function createTask(title, done, user_id) {
  const sql = `
    INSERT INTO tasks (title, done, user_id) VALUES ($1, $2, $3) RETURNING *
    `;
  const {
    rows: [task],
  } = await db.query(sql, [title, done, user_id]);
  return task;
}

export async function getTaskById(id) {
  const sql = `
  SELECT * FROM tasks WHERE id = $1
  `;
  const {
    rows: [task],
  } = await db.query(sql, [id]);
  return task;
}

export async function getTasksByUserId(id) {
  const sql = `
  SELECT * FROM tasks WHERE user_id = $1
  `;
  const { rows: tasks } = await db.query(sql, [id]);
  return tasks;
}

export async function updateTaskByTaskId(taskId, title, done, userId) {
  const sql = `
  UPDATE tasks SET title = $2, done = $3, user_id = $4 WHERE tasks.id = $1
  `;
  const {
    rows: [task],
  } = await db.query(sql, [taskId, title, done, userId]);
  return task;
}

export async function deleteTaskByTaskId(id) {
  const sql = `
    DELETE FROM tasks WHERE id = $1
    `;
  const {
    rows: [task],
  } = await db.query(sql, [id]);
  return task;
}
