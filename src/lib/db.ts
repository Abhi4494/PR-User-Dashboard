import path from "path";
import dotenv from "dotenv";
import { Sequelize } from "sequelize";

// Load this service's own .env (DB creds, port, redis).
dotenv.config({ path: path.resolve(__dirname, "../../.env") });

// The shared models package is a connection-agnostic CommonJS factory.
// eslint-disable-next-line @typescript-eslint/no-var-requires
const initModels = require("pr-models");

// This service owns its OWN connection (MSSQL), mirroring the parent's configSQL.
const sequelize = new Sequelize(
  process.env.DB_DATABASE_SQL as string,
  process.env.DB_USERNAME_SQL as string,
  process.env.DB_PASSWORD_SQL as string,
  {
    host: process.env.DB_HOST_SQL,
    port: Number(process.env.DB_PORT_SQL || 1433),
    dialect: "mssql",
    timezone: "+00:00",
    pool: { max: 10, min: 0, acquire: 60000, idle: 10000 },
    dialectOptions: {
      options: {
        encrypt: false,
        trustServerCertificate: true,
        useUTC: true,
        requestTimeout: 120000,
      },
    },
    logging: false,
  }
);

// Build all models from the shared package against our connection.
const db = initModels(sequelize);

sequelize
  .authenticate()
  .then(() => console.log("[PRUserDashboard] DB AUTH ✅ PASS"))
  .catch((e: Error) => console.log("[PRUserDashboard] DB AUTH ❌ FAIL:", e.message));

export { sequelize };
export default db;
