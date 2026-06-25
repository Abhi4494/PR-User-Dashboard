import Fastify from "fastify";
import { registerUserDashboardRoutes } from "./routes/userDashboard";

const app = Fastify({ logger: true });

app.get("/health", async () => ({ ok: true, service: "PRUserDashboard" }));

registerUserDashboardRoutes(app);

const PORT = Number(process.env.DASHBOARD_PORT || 4000);

app
  .listen({ port: PORT, host: "0.0.0.0" })
  .then(() => app.log.info(`PRUserDashboard API running on http://localhost:${PORT}`))
  .catch((err) => {
    app.log.error(err);
    process.exit(1);
  });
