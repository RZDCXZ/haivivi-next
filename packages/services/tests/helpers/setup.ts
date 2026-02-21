import { db } from "@repo/db";
import { afterAll, afterEach } from "vitest";

import { cleanupFactory } from "./factory";

/**
 * 安装测试生命周期钩子
 *
 * - afterEach: 清理 factory 创建的数据，确保用例之间隔离
 * - afterAll: 断开数据库连接
 */
export function setupTestDatabase() {
  afterEach(async () => {
    await cleanupFactory();
  });

  afterAll(async () => {
    await cleanupFactory();
    await db.$disconnect();
  });
}
