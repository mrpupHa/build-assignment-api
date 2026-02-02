// Create PostgreSQL Connection Pool here !
import * as pg from "pg";
import "dotenv/config";
const { Pool } = pg.default;
const dbPassword = process.env.DB_PASSWORD;

const connectionPool = new Pool({
  connectionString: `postgresql://postgres:${dbPassword}@localhost:5432/lms-assignment-2`,
});

export default connectionPool;
