import type { FastifyInstance } from "fastify";
import db from "../lib/models";
import { decryptPassword } from "../lib/password";
import { LoginBody } from "../schemas/userDashboard";

export function registerAuthRoutes(app: FastifyInstance) {
  // POST /auth/login  -> { token, user }
  app.post("/auth/login", async (req, reply) => {
    const { email, password } = LoginBody.parse(req.body);

    const user = await db.Registrations.findOne({ where: { Email: email } });
    if (!user) return reply.code(401).send({ message: "Invalid credentials" });

    let stored = "";
    try {
      stored = decryptPassword(user.Password);
    } catch {
      stored = "";
    }
    if (!stored || stored !== password) {
      return reply.code(401).send({ message: "Invalid credentials" });
    }

    const registrationId = Number(user.RegistrationID);
    const token = await reply.jwtSign({ registrationId });

    return reply.send({
      token,
      user: { registrationId, name: user.Name, email: user.Email },
    });
  });
}
