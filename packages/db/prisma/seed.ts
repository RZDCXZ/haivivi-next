import { db } from "../index";
import { seedMock } from "./mock/index";

async function main() {
  // 1. 生产环境必须的初始化数据（所有环境都会执行）
  // await seedEssentialData();
  console.log("process.env.DB_SEED_MOCK:", process.env.DB_SEED_MOCK);

  // 2. Mock 数据（仅在 DB_SEED_MOCK=true 时执行）
  console.log("DB_SEED_MOCK:", process.env.DB_SEED_MOCK);
  if (process.env.DB_SEED_MOCK === "true") {
    await seedMock();
  }

  console.log("🎉 数据初始化完成！");
}

main()
  .catch((e) => {
    console.error("❌ 数据初始化失败:", e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
