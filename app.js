import mysql from "mysql2/promise";

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "NodeRestApi",
});

console.log("mysql2 connection created successfully!");

const db = await connection;


const [databases] = await db.execute("SHOW DATABASES");
console.log("Databases:", databases);


await db.execute(`
  CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL
  )
`);


await db.execute(`
  CREATE TABLE IF NOT EXISTS posts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id)
  )
`);

const [data] = await db.execute("SELECT * FROM users");

console.log("Users:", data);