import type { FastifyInstance } from "fastify";
import {
  listCategories,
  listSubcategories,
  listProducts,
  globalSearch,
  scopedSearch,
} from "../controllers/master";

export function registerMasterRoutes(app: FastifyInstance) {
  app.get("/master/categories", listCategories);
  app.get("/master/subcategories", listSubcategories);
  app.get("/master/products", listProducts);
  app.get("/master/global-search", globalSearch);
  app.get("/master/scoped-search", scopedSearch);
}
