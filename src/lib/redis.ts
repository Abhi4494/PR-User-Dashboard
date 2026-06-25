import Redis from "ioredis";

export const redis = new Redis(process.env.REDIS_URL || "redis://127.0.0.1:6379", {
  maxRetriesPerRequest: 2,
});

redis.on("error", (err) => {
  // Don't crash the API if Redis is down — caching just becomes a no-op upstream.
  console.error("[redis] connection error:", err.message);
});
