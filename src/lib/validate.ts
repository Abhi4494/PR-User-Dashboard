import type { ZodObject, ZodRawShape, infer as ZodInfer } from "zod";

/**
 * Parse a request query (or any object) against a Zod object schema in STRICT
 * mode: any key not defined on the schema causes a ZodError. The global error
 * handler turns that ZodError into a 400, so passing a random/unknown query
 * param like `?foo=bar` is rejected instead of silently ignored.
 */
export function parseStrict<T extends ZodRawShape>(
  schema: ZodObject<T>,
  data: unknown
): ZodInfer<ZodObject<T>> {
  return schema.strict().parse(data);
}
