import { Hono } from "hono";

import { authRoutes } from "./auth.js";
import { usersRoutes } from "./users.js";

export const v1Routes = new Hono();

// 注册 v1 版本的所有路由
v1Routes.route("/auth", authRoutes);
v1Routes.route("/users", usersRoutes);

// API 版本信息
v1Routes.get("/", (c) =>
  c.json({
    version: "v1",
    endpoints: [
      { path: "/auth", description: "Authentication endpoints" },
      { path: "/users", description: "User management endpoints" },
    ],
  })
);
