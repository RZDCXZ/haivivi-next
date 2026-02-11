import { Hono } from "hono";

export const authRoutes = new Hono();

/**
 * 用户登录
 * POST /api/v1/auth/login
 */
authRoutes.post("/login", async (c) => {
  const body = await c.req.json<{ email: string; password: string }>();

  // TODO: 实现实际的登录逻辑
  // 1. 验证用户凭证
  // 2. 生成 JWT token
  // 3. 返回用户信息和 token

  return c.json({
    message: "Login endpoint - to be implemented",
    email: body.email,
  });
});

/**
 * 用户注册
 * POST /api/v1/auth/register
 */
authRoutes.post("/register", async (c) => {
  const body = await c.req.json<{
    email: string;
    password: string;
    name: string;
  }>();

  // TODO: 实现实际的注册逻辑
  // 1. 验证输入
  // 2. 检查用户是否已存在
  // 3. 创建用户
  // 4. 发送验证邮件

  return c.json(
    {
      message: "Register endpoint - to be implemented",
      email: body.email,
    },
    201
  );
});

/**
 * 刷新 Token
 * POST /api/v1/auth/refresh
 */
authRoutes.post("/refresh", (c) => {
  // TODO: 实现 token 刷新逻辑
  return c.json({
    message: "Refresh token endpoint - to be implemented",
  });
});

/**
 * 用户登出
 * POST /api/v1/auth/logout
 */
authRoutes.post("/logout", (c) => {
  // TODO: 实现登出逻辑（如果需要服务端维护 session）
  return c.json({
    message: "Logged out successfully",
  });
});
