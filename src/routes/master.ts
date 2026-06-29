import type { FastifyInstance } from "fastify";
import { listCategories, listSubcategories } from "../controllers/master";

export function registerMasterRoutes(app: FastifyInstance) {
  app.get("/master/categories", listCategories);
  app.get("/master/subcategories", listSubcategories);
}
