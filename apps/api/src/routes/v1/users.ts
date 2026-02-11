import { Hono } from "hono";

export const usersRoutes = new Hono();

/**
 * 获取当前用户信息
 * GET /api/v1/users/me
 */
usersRoutes.get("/me", (c) => {
  // TODO: 从 JWT token 中获取用户 ID，查询用户信息
  return c.json({
    message: "Get current user endpoint - to be implemented",
  });
});

/**
 * 更新当前用户信息
 * PATCH /api/v1/users/me
 */
usersRoutes.patch("/me", async (c) => {
  const body = await c.req.json();

  // TODO: 更新用户信息
  return c.json({
    message: "Update current user endpoint - to be implemented",
    data: body,
  });
});

/**
 * 获取用户公开信息
 * GET /api/v1/users/:id
 */
usersRoutes.get("/:id", (c) => {
  const id = c.req.param("id");

  // TODO: 获取用户公开信息
  return c.json({
    message: "Get user by ID endpoint - to be implemented",
    userId: id,
  });
});
