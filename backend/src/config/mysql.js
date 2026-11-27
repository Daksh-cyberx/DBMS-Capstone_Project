import mysql from "mysql2/promise";

const mysqlUrl = process.env.MYSQL_URL || process.env.MYSQL_PUBLIC_URL;
const poolOptions = { waitForConnections: true, connectionLimit: 10, queueLimit: 0 };

export const mysqlPool = mysql.createPool(mysqlUrl ? { ...poolOptions, uri: mysqlUrl } : {
  ...poolOptions,
  host: process.env.MYSQL_HOST || process.env.MYSQLHOST,
  port: Number(process.env.MYSQL_PORT || process.env.MYSQLPORT || 3306),
  user: process.env.MYSQL_USER || process.env.MYSQLUSER,
  password: process.env.MYSQL_PASSWORD || process.env.MYSQLPASSWORD,
  database: process.env.MYSQL_DATABASE || process.env.MYSQLDATABASE
});

export async function checkMySQL() {
  const [rows] = await mysqlPool.query("SELECT 1 AS connected");
  return rows[0].connected === 1;
}
