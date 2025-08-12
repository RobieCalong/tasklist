
DROP TABLE IF EXISTS tasks;
DROP TABLE IF EXISTS users;

CREATE TABLE users(
    id SERIAL PRIMARY KEY,
    username text UNIQUE NOT NULL,
    password text NOT NULL
);

CREATE TABLE tasks (
    id SERIAL PRIMARY KEY,
    title text NOT NULL,
    done boolean NOT NULL,
    user_id int NOT NULL REFERENCES users(id) ON DELETE CASCADE
);