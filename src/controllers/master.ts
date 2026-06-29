import type { FastifyRequest, FastifyReply } from "fastify";
import { Op } from "sequelize";
import db from "../lib/models";
import { MasterListQuery, SubcategoryListQuery } from "../schemas/userDashboard";
import { parseStrict } from "../lib/validate";

// GET /master/categories — public, searchable, paginated list of top-level categories
export async function listCategories(req: FastifyRequest, reply: FastifyReply) {
  const { search, page, pageSize } = parseStrict(MasterListQuery, req.query);

  const where: Record<string | symbol, unknown> = {
    ParentCategory: 0,
    IsActive: true,
    IsValid: 1,
  };

  if (search) {
    where[Op.or] = [
      { CategoryName: { [Op.like]: `%${search}%` } },
      { Url: { [Op.like]: `%${search}%` } },
    ];
  }

  const { count, rows } = await db.Categories.findAndCountAll({
    where,
    attributes: ["CategoryId", "CategoryName"],
    order: [["CategoryName", "ASC"]],
    limit: pageSize,
    offset: (page - 1) * pageSize,
  });

  return reply.send({
    message: "Categories retrieved successfully",
    total: count,
    page,
    pageSize,
    totalPages: Math.ceil(count / pageSize),
    categories: rows,
  });
}

// GET /master/subcategories — public, searchable, paginated list of a category's children
export async function listSubcategories(req: FastifyRequest, reply: FastifyReply) {
  const { categoryId, search, page, pageSize } = parseStrict(SubcategoryListQuery, req.query);

  const where: Record<string | symbol, unknown> = {
    ParentCategory: categoryId,
    IsActive: true,
    IsValid: 1,
  };

  if (search) {
    where[Op.or] = [
      { CategoryName: { [Op.like]: `%${search}%` } },
      { Url: { [Op.like]: `%${search}%` } },
    ];
  }

  const { count, rows } = await db.Categories.findAndCountAll({
    where,
    attributes: ["CategoryId", "CategoryName"],
    order: [["CategoryName", "ASC"]],
    limit: pageSize,
    offset: (page - 1) * pageSize,
  });

  return reply.send({
    message: "Subcategories retrieved successfully",
    total: count,
    page,
    pageSize,
    totalPages: Math.ceil(count / pageSize),
    subcategories: rows,
  });
}
