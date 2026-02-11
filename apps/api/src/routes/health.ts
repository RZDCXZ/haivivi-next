import { Hono } from "hono";

export const healthRoutes = new Hono();

/**
 * 健康检查接口
 * GET /health
 */
healthRoutes.get("/", (c) =>
  c.json({
    status: "ok",
    service: "api",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  })
);

/**
 * 就绪检查接口
 * GET /health/ready
 */
healthRoutes.get("/ready", (c) => {
  // 这里可以添加数据库连接检查等逻辑
  return c.json({
    status: "ready",
    checks: {
      database: "ok",
      cache: "ok",
    },
  });
});

/**
 * 存活检查接口
 * GET /health/live
 */
healthRoutes.get("/live", (c) =>
  c.json({
    status: "alive",
  })
);
