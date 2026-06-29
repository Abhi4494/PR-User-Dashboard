import type { FastifyRequest, FastifyReply } from "fastify";
import { Op, fn, col } from "sequelize";
import db from "../lib/models";
import {
  MasterListQuery,
  SubcategoryListQuery,
  ProductListQuery,
  GlobalSearchQuery,
  ScopedSearchQuery,
} from "../schemas/userDashboard";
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
    data: rows,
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
    data: rows,
  });
}

// GET /master/products — public, searchable, paginated list of products,
// optionally scoped to a category and/or subcategory.
export async function listProducts(req: FastifyRequest, reply: FastifyReply) {
  const { categoryId, SubcategoryId, search, page, pageSize } = parseStrict(ProductListQuery, req.query);

  const where: Record<string | symbol, unknown> = {
    IsActive: true,
    IsValid: 1,
  };

  // categoryId/SubcategoryId are optional — only filter when provided, otherwise
  // Sequelize throws on an `undefined` where value.
  if (categoryId !== undefined) where.CategoryID = categoryId;
  if (SubcategoryId !== undefined) where.SubCategoryID = SubcategoryId;

  if (search) {
    where[Op.or] = [
      { Name: { [Op.like]: `%${search}%` } },
      { Url: { [Op.like]: `%${search}%` } },
    ];
  }

  const { count, rows } = await db.Products.findAndCountAll({
    where,
    attributes: ["ProductID", "Name"],
    include: withCategoryName(),
    order: [["Name", "ASC"]],
    limit: pageSize,
    offset: (page - 1) * pageSize,
  });

  return reply.send({
    message: "Products retrieved successfully",
    total: count,
    page,
    pageSize,
    totalPages: Math.ceil(count / pageSize),
    data: rows,
  });
}

// Include the parent category's name on each product (via the CategoryID
// association). Fresh array per call so Sequelize never mutates a shared one.
const withCategoryName = () => [
  { model: db.Categories, as: "category", attributes: ["CategoryName"] },
];

// Build the product WHERE for a search term (Name/Url match + active/valid).
function productSearchWhere(q: string): Record<string | symbol, unknown> {
  const like = { [Op.like]: `%${q}%` };
  return {
    IsActive: true,
    IsValid: 1,
    [Op.or]: [{ Name: like }, { Url: like }],
  };
}

// Product-derived, deduped subcategories: the subcategories that the products
// matching `where` belong to, with a hit count. Mirrors the .NET behavior of
// returning the subcategories of the matching products (deduped here).
async function subcategoriesForProducts(where: Record<string | symbol, unknown>) {
  const grouped = (await db.Products.findAll({
    where: { ...where, SubCategoryID: { [Op.gt]: 0 } },
    attributes: ["SubCategoryID", [fn("COUNT", col("ProductID")), "productCount"]],
    group: ["SubCategoryID"],
    raw: true,
  })) as unknown as Array<{ SubCategoryID: number | string; productCount: number | string }>;

  const ids = grouped.map((g) => g.SubCategoryID);
  if (ids.length === 0) return [];

  const cats = (await db.Categories.findAll({
    where: { CategoryId: { [Op.in]: ids } },
    attributes: ["CategoryId", "CategoryName", "Url", "ParentCategory"],
    raw: true,
  })) as unknown as Array<{ CategoryId: number | string; CategoryName: string; Url: string; ParentCategory: number | string }>;

  const countById = new Map(grouped.map((g) => [String(g.SubCategoryID), Number(g.productCount)]));
  return cats
    .map((c) => ({ ...c, productCount: countById.get(String(c.CategoryId)) ?? 0 }))
    .sort((a, b) => String(a.CategoryName).localeCompare(String(b.CategoryName)));
}

// GET /master/global-search — global search (no scope).
// categories = all industries; products = name/url match; subcategories =
// the deduped subcategories those matching products belong to.
export async function globalSearch(req: FastifyRequest, reply: FastifyReply) {
  const { q, limit } = parseStrict(GlobalSearchQuery, req.query);
  const where = productSearchWhere(q);

  const [categories, products, subcategories] = await Promise.all([
    db.Categories.findAll({
      where: { IsActive: true, IsValid: 1, ParentCategory: 0 },
      attributes: ["CategoryId", "CategoryName", "Url"],
      order: [["CategoryName", "ASC"]],
      raw: true,
    }),
    db.Products.findAll({
      where,
      attributes: ["ProductID", "Name", "Url", "CategoryID", "SubCategoryID"],
      include: withCategoryName(),
      order: [["Name", "ASC"]],
      limit,
      raw: true,
      nest: true,
    }),
    subcategoriesForProducts(where),
  ]);

  return reply.send({
    message: "Search results retrieved successfully",
    query: q,
    categories,
    subcategories,
    products,
  });
}

// GET /master/scoped-search — drill into a category or subcategory.
// type=category    -> products in that category + their deduped subcategories
// type=subcategory -> products in that subcategory only
export async function scopedSearch(req: FastifyRequest, reply: FastifyReply) {
  const { q, id, type, limit } = parseStrict(ScopedSearchQuery, req.query);
  const base = productSearchWhere(q);

  if (type === "subcategory") {
    const products = await db.Products.findAll({
      where: { ...base, SubCategoryID: id },
      attributes: ["ProductID", "Name", "Url", "CategoryID", "SubCategoryID"],
      include: withCategoryName(),
      order: [["Name", "ASC"]],
      limit,
      raw: true,
      nest: true,
    });
    return reply.send({
      message: "Search results retrieved successfully",
      query: q,
      id,
      type,
      subcategories: null,
      products,
    });
  }

  // type === "category"
  const where = { ...base, CategoryID: id };
  const [products, subcategories] = await Promise.all([
    db.Products.findAll({
      where,
      attributes: ["ProductID", "Name", "Url", "CategoryID", "SubCategoryID"],
      include: withCategoryName(),
      order: [["Name", "ASC"]],
      limit,
      raw: true,
      nest: true,
    }),
    subcategoriesForProducts(where),
  ]);

  return reply.send({
    message: "Search results retrieved successfully",
    query: q,
    id,
    type,
    subcategories,
    products,
  });
}