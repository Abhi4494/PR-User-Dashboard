import Fastify from "fastify";
import type { FastifyError } from "fastify";
import jwt from "@fastify/jwt";
import { ZodError } from "zod";
import { registerAuthRoutes } from "./routes/auth";
import { registerUserDashboardRoutes } from "./routes/userDashboard";
import { registerMasterRoutes } from "./routes/master";

// Bump this when introducing breaking API changes; routes mount under /api/<version>.
const API_VERSION = process.env.API_VERSION || "v1";
const API_PREFIX = `/api/${API_VERSION}`;

const app = Fastify({ logger: true });

// Turn zod validation failures into 400s instead of 500s.
app.setErrorHandler((err, req, reply) => {
  if (err instanceof ZodError) {
    return reply.code(400).send({ message: "Validation failed", errors: err.flatten() });
  }
  req.log.error(err);
  const e = err as FastifyError;
  return reply.code(e.statusCode || 500).send({ message: e.message || "Internal Server Error" });
});

// JWT
app.register(jwt, { secret: process.env.JWT_SECRET || "change-me-in-prod" });

// reusable auth guard for protected routes
app.decorate("authenticate", async function (req, reply) {
  try {
    await req.jwtVerify();
  } catch {
    reply.code(401).send({ message: "Unauthorized" });
  }
});

// public, unversioned health check
app.get("/health", async () => ({ ok: true, service: "PRUserDashboard", apiVersion: API_VERSION }));

// versioned routes — everything mounts under /api/<version>
app.register(
  async (api) => {
    registerAuthRoutes(api);
    registerUserDashboardRoutes(api);
    registerMasterRoutes(api);
  },
  { prefix: API_PREFIX }
);

const PORT = Number(process.env.DASHBOARD_PORT || 4000);

app
  .listen({ port: PORT, host: "0.0.0.0" })
  .then(() => app.log.info(`PRUserDashboard API running on http://localhost:${PORT}`))
  .catch((err) => {
    app.log.error(err);
    process.exit(1);
  });
