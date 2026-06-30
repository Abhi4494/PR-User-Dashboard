import type { FastifyRequest, FastifyReply } from "fastify";
import { Op, fn, col, QueryTypes } from "sequelize";
import db from "../lib/models";
import { sequelize } from "../lib/db";
import {
  MasterListQuery,
  SubcategoryListQuery,
  ProductListQuery,
  GlobalSearchQuery,
  ScopedSearchQuery,
  ProductLocationQuery,
  PriceTrendQuery,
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


// POST /master/product/location — the countries a product is mapped to (via
// ProductLocationMappings). Single round-trip: the mapped LocationIds are
// resolved with a sub-select so the DB does the join instead of a second query.
export async function listProductLocations(req: FastifyRequest, reply: FastifyReply) {
  const { productId } = parseStrict(ProductLocationQuery, req.query);

  const locations = await db.Countries.findAll({
    where: {
      // productId is validated to a positive integer above, so interpolating it
      // into the sub-select is injection-safe.
      CountryID: {
        [Op.in]: sequelize.literal(
          `(SELECT LocationId FROM ProductLocationMappings WHERE ProductId = ${productId})`
        ),
      },
    },
    attributes: ["CountryID", "CountryName"],
    order: [["CountryName", "ASC"]],
    raw: true,
  });

  return reply.send({
    message: "Product locations retrieved successfully",
    data: locations,
  });
}

const MONTH_NAMES = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

// Format a DATEONLY value (string "YYYY-MM-DD" or Date) as "15 May 2025".
// Parsed by parts to avoid timezone shifting a date-only value across a day.
function formatTrendDate(value: string | Date): string {
  const iso = value instanceof Date ? value.toISOString().slice(0, 10) : String(value).slice(0, 10);
  const [year, month, day] = iso.split("-");
  return `${Number(day)} ${MONTH_NAMES[Number(month) - 1]} ${year}`;
}

// Range -> time window in months (null = no lower bound, i.e. all history).
const PRICE_TREND_RANGES = {
  "3M": 3,
  "6M": 6,
  "1Y": 12,
  "3Y": 36,
  "5Y": 60,
  All: null,
} as const;

// One row per distinct Date for a product+location in `table` (a date can have
// several entries — keep the most recent one by PriceIndexId), oldest -> newest.
// `dateFilter` is the pre-built window clause; both the actual and forecast
// tables share the same shape, so the same query serves both. `table` comes from
// a fixed whitelist below (never user input), so interpolating it is safe.
function fetchDedupedSeries(
  table: "PriceIndexes" | "ForecastPriceIndexes",
  productId: number,
  locationId: number,
  dateFilter: string,
  monthsBack: number
) {
  return sequelize.query<{ Date: string; NewPrice: number | null }>(
    `SELECT [Date], [NewPrice]
       FROM (
         SELECT [Date], [NewPrice],
                ROW_NUMBER() OVER (
                  PARTITION BY [Date]
                  ORDER BY [PriceIndexId] DESC
                ) AS rn
           FROM [${table}]
          WHERE [ProductID] = :productId
            AND [LocationID] = :locationId
            AND [IsValid] = 1
            AND [Date] IS NOT NULL
            ${dateFilter}
       ) t
      WHERE t.rn = 1
      ORDER BY [Date] ASC`,
    {
      replacements: { productId, locationId, monthsBack },
      type: QueryTypes.SELECT,
    }
  );
}

// GET /master/product/price-trend — PriceIndexes time series for a product at a
// location. locationId is optional: when omitted we pick the product's location
// with the most recent price data. The range selects the time window (measured
// back from the latest available data point); every price row in that window is
// returned, ordered oldest -> newest.
export async function getPriceTrend(req: FastifyRequest, reply: FastifyReply) {
  const { productId, locationId, range } = parseStrict(PriceTrendQuery, req.query);
  const months = PRICE_TREND_RANGES[range];

  const productData = await db.Products.findOne({
    where: { ProductID: productId, IsActive: true, IsValid: 1 },
    attributes: ["ProductID", "Name","UnitId"],
    raw: true,
  });

  if (!productData) {
    return reply.code(404).send({ message: `Product ${productId} not found` });
  }

  // Resolve the location when the caller didn't pin one: the product's location
  // whose price data is the most recent (guarantees the series isn't empty).
  let resolvedLocationId = locationId;
  if (resolvedLocationId === undefined) {
    const [picked] = await sequelize.query<{ LocationID: number }>(
      `SELECT TOP 1 [LocationID]
         FROM [PriceIndexes]
        WHERE [ProductID] = :productId AND [IsValid] = 1 AND [LocationID] IS NOT NULL
        GROUP BY [LocationID]
        ORDER BY MAX([Date]) DESC`,
      { replacements: { productId }, type: QueryTypes.SELECT }
    );
    if (!picked) {
      return reply.send({
        message: "Price trend retrieved successfully  12",
        productId,
        location: null,
        range,
        count: 0,
        data: [],
      });
    }
    resolvedLocationId = picked.LocationID;
  }

  // Lower bound = latest data point for this product+location minus the window.
  // Note: the bind carries the negative value (`:monthsBack`) rather than writing
  // `-:months` — Sequelize won't substitute a placeholder sitting right after `-`.
  const dateFilter =
    months === null
      ? ""
      : `AND [Date] >= DATEADD(month, :monthsBack, (
           SELECT MAX([Date]) FROM [PriceIndexes]
            WHERE [ProductID] = :productId AND [LocationID] = :locationId AND [IsValid] = 1
         ))`;

  // Actual + forecast series, same dedupe-per-date logic and window (the window
  // is anchored to the actual table's latest date for both, so they line up).
  const monthsBack = months === null ? 0 : -months;
  const [rows, forecastRows] = await Promise.all([
    fetchDedupedSeries("PriceIndexes", productId, resolvedLocationId, dateFilter, monthsBack),
    fetchDedupedSeries("ForecastPriceIndexes", productId, resolvedLocationId, dateFilter, monthsBack),
  ]);

  // Country name for the resolved location + the product<->location mapping rows
  // (grade / LocationData like "Spot, (32% Lye)"). A product+location can map to
  // several grades, so this is an array.
  const [location, mappings,units] = await Promise.all([
    db.Countries.findByPk(resolvedLocationId, {
      attributes: ["CountryID", "CountryName","CountryShortName"],
      raw: true,
    }) as Promise<{ CountryID: number; CountryName: string } | null>,
    db.ProductLocationMappings.findAll({
      where: { ProductId: productId, LocationId: resolvedLocationId },
      attributes: ["ProductLocationMappingId", "LocationId", "LocationData"],
      raw: true,
    }),
    // Parent unit (the product's own UnitId) + its child units, in one array.
    db.Units.findAll({
      where: {
        [Op.or]: [{ UnitId: productData.UnitId }, { ParentUnitId: productData.UnitId }],
      },
      attributes: ["UnitId", "Name",],
      raw: true,
    }) as Promise<Array<{ UnitId: number; Name: string; }>>,
  ]);

  // Parent first (its UnitId equals the product's UnitId), then the children.
  // is_select flags the product's own unit (the parent) in the list.
  const unitList = units
    .sort((a, b) =>
      a.UnitId === productData.UnitId ? -1 : b.UnitId === productData.UnitId ? 1 : 0
    )
    .map((u) => ({ ...u, is_select: u.UnitId === productData.UnitId }));

  const toPoint = (r: { Date: string; NewPrice: number | null }) => ({
    date: formatTrendDate(r.Date),
    price: r.NewPrice === null ? null : Number(r.NewPrice),
  });
  const priceTrendData = rows.map(toPoint);
  const forecastData = forecastRows.map(toPoint);

  return reply.send({
    message: "Price trend retrieved successfully",
    productData,
    // productId,
    location,
    Incoterm:mappings,
    units: unitList,
    range,
    count: rows.length,
    forecastCount: forecastRows.length,
    data: { historical: priceTrendData, forecast: forecastData },
  });
}