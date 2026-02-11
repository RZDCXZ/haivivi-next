import { expect, test } from "@playwright/test";

/**
 * 预设提示词 - 列表与筛选测试
 *
 * 测试数据由 packages/db 的 mock seed 提供（DB_SEED_MOCK=true）：
 *   - 共 15 条（固定 ID: mock_preset_prompt_01 ~ 15）
 *   - 5 条 AI 相关、5 条客服相关、5 条其他
 *
 * 默认每页 10 条，按创建时间倒序排列
 *
 * 注意：测试用例不应删除 mock seed 数据，
 * 需要临时数据的用例应自行创建并在测试结束后清理
 */

const PAGE_URL = "/digital-content/preset-prompts";

/** URL 匹配正则（提取到顶层以满足 biome lint 规范） */
const SEARCH_RE = /search=/;

test.describe("预设提示词列表", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(PAGE_URL);
    // 等待表格加载完成
    await page.waitForSelector("[data-slot='table']");
  });

  test("页面标题正确显示", async ({ page }) => {
    await expect(
      page.getByRole("heading", { name: "预设提示词" })
    ).toBeVisible();
  });

  test("表格列头正确显示", async ({ page }) => {
    const headerRow = page.locator(
      "[data-slot='table-header'] [data-slot='table-row']"
    );
    await expect(headerRow.getByText("标题")).toBeVisible();
    await expect(headerRow.getByText("内容")).toBeVisible();
    await expect(headerRow.getByText("操作")).toBeVisible();
  });

  test("数据行包含标题和内容列", async ({ page }) => {
    // 验证第一行包含测试数据（按创建时间倒序，最后创建的排在最前）
    const firstRow = page
      .locator("[data-slot='table-body'] [data-slot='table-row']")
      .first();
    const cells = firstRow.locator("[data-slot='table-cell']");

    // 至少有 3 列：标题、内容、操作
    await expect(cells).toHaveCount(3);

    // 验证内容非空
    const titleCell = cells.nth(0);
    const contentCell = cells.nth(1);
    await expect(titleCell).not.toBeEmpty();
    await expect(contentCell).not.toBeEmpty();
  });

  test("每行包含操作按钮", async ({ page }) => {
    const firstRow = page
      .locator("[data-slot='table-body'] [data-slot='table-row']")
      .first();
    await expect(
      firstRow.getByRole("button", { name: "打开菜单" })
    ).toBeVisible();
  });
});

test.describe("预设提示词分页", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(PAGE_URL);
    await page.waitForSelector("[data-slot='table']");
  });

  test("分页导航正确显示", async ({ page }) => {
    const pagination = page.locator("nav[aria-label='pagination']");
    await expect(pagination).toBeVisible();
  });

  test("第一页时上一页按钮不可点击", async ({ page }) => {
    const prevButton = page.locator("[aria-label='Go to previous page']");
    await expect(prevButton).toBeVisible();
    // 第一页时强制点击上一页，URL 应保持不变（未导航）
    const urlBefore = page.url();
    await prevButton.click({ force: true });
    // 短暂等待确认没有导航发生
    await page.waitForTimeout(500);
    await expect(page).toHaveURL(urlBefore);
  });
});

test.describe("预设提示词搜索筛选", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(PAGE_URL);
    await page.waitForSelector("[data-slot='table']");
  });

  test("搜索框正确显示", async ({ page }) => {
    const searchInput = page.getByPlaceholder("请输入标题");
    await expect(searchInput).toBeVisible();
  });

  test("搜索无匹配结果显示空状态", async ({ page }) => {
    const searchInput = page.getByPlaceholder("请输入标题");

    await searchInput.fill("不存在的关键词XYZ123");
    await searchInput.press("Enter");

    await page.waitForURL(SEARCH_RE);
    await page.waitForSelector("[data-slot='table']");

    // 应该显示 "暂无数据"
    await expect(page.getByText("暂无数据")).toBeVisible();
  });
});

test.describe("预设提示词工具栏", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(PAGE_URL);
    await page.waitForSelector("[data-slot='table']");
  });

  test("新增按钮正确显示", async ({ page }) => {
    const addButton = page.getByTitle("新增");
    await expect(addButton).toBeVisible();
  });

  test("刷新按钮正确显示", async ({ page }) => {
    const refreshButton = page.getByTitle("刷新");
    await expect(refreshButton).toBeVisible();
  });

  test("点击刷新按钮可以刷新数据", async ({ page }) => {
    const refreshButton = page.getByTitle("刷新");
    await refreshButton.click();

    // 刷新后表格仍然正常显示
    await page.waitForSelector("[data-slot='table']");
    const rows = page.locator(
      "[data-slot='table-body'] [data-slot='table-row']"
    );
    const count = await rows.count();
    expect(count).toBeGreaterThan(0);
  });
});
