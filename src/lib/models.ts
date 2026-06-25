import path from "path";
import dotenv from "dotenv";

/**
 * Reuse the EXISTING Sequelize models from the parent project, read-only.
 *
 * As a submodule this folder lives at <parent>/PRUserDashboard, so the parent
 * root is three levels up from this file (src/lib -> src -> PRUserDashboard -> parent).
 */
const PARENT_ROOT = path.resolve(__dirname, "../../..");

// Load the parent project's .env FIRST so the shared models get DB credentials.
// dotenv does not override variables that are already set, so the parent's
// configSQL.js (which also calls dotenv) will not clobber these.
dotenv.config({ path: path.join(PARENT_ROOT, ".env") });
// Then load this service's own .env (port, redis, etc.).
dotenv.config({ path: path.resolve(__dirname, "../../.env") });

// The parent models are plain CommonJS, so a direct require works from tsx.
// eslint-disable-next-line @typescript-eslint/no-var-requires
const db = require(path.join(PARENT_ROOT, "server", "models"));

export default db;
