import "dotenv/config";
import app from "./app.js";
import { checkMySQL, mysqlPool } from "./config/mysql.js";
import { connectMongo } from "./config/mongo.js";

const PORT = Number(process.env.PORT || 5000);

async function start() {
  try {
    await checkMySQL();
    console.log("MySQL connected");
    await connectMongo();
    app.listen(PORT, "0.0.0.0", () => console.log(`Smart Office API listening on port ${PORT}`));
  } catch (error) {
    console.error("Database connection failed:", error);
    await mysqlPool.end().catch(() => {});
    process.exit(1);
  }
}

start();
