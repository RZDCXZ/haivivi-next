import { Hono } from "hono";
import { cors } from "hono/cors";
import { logger } from "hono/logger";

import { healthRoutes } from "./routes/health.js";
import { v1Routes } from "./routes/v1/index.js";

const app = new Hono();

// 全局中间件
app.use("*", logger());
app.use(
  "*",
  cors({
    origin: "*", // 生产环境应限制来源
    allowMethods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowHeaders: ["Content-Type", "Authorization"],
  })
);

// 注册路由
app.route("/health", healthRoutes);
app.route("/api/v1", v1Routes);

// 根路由 - API 信息
app.get("/", (c) =>
  c.json({
    name: "@repo/api",
    version: "0.0.0",
    description: "Haivivi Public RESTful API",
    documentation: "/api/v1/docs",
    endpoints: {
      health: "/health",
      api: "/api/v1",
    },
  })
);

// 404 处理
app.notFound((c) =>
  c.json(
    {
      error: "Not Found",
      message: `Route ${c.req.method} ${c.req.path} not found`,
    },
    404
  )
);

// 全局错误处理
app.onError((err, c) => {
  console.error("API Error:", err);
  return c.json(
    {
      error: "Internal Server Error",
      message: process.env.NODE_ENV === "development" ? err.message : undefined,
    },
    500
  );
});

// 启动服务
const port = Number(process.env.PORT) || 3002;

console.log(`🚀 Haivivi Public API is running on http://localhost:${port}`);

export default {
  port,
  fetch: app.fetch,
};

// 导出 app 实例供测试使用
export { app };
