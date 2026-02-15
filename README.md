# Haivivi Next

基于 [next-forge](https://github.com/haydenbleasel/next-forge) 构建的 Monorepo 项目。

## 快速开始

### 环境要求

- Node.js 22+
- [pnpm](https://pnpm.io) 10.x
- [Docker](https://www.docker.com/)（用于本地数据库）

### 1. 安装依赖

```bash
pnpm install
```

### 2. 启动本地数据库

```bash
docker compose up -d
```

数据库连接信息：

| 参数     | 值        |
| -------- | --------- |
| Host     | localhost |
| Port     | 5432      |
| Database | haivivi   |
| User     | postgres  |
| Password | 123456    |

### 3. 初始化数据库

一键完成迁移 + 填充 mock 数据：

```bash
pnpm seed
```

> 等价于 `pnpm db:migrate`（生成 Prisma Client → 应用迁移）+ `DB_SEED_MOCK=true pnpm db:seed`（填充 mock 数据）。

### 4. 安装 E2E 测试浏览器（可选）

如需本地运行 E2E 测试，需先安装 Playwright 浏览器（仅首次需要）：

```bash
pnpm e2e:setup
```

### 5. 启动开发服务

```bash
pnpm dev
```

该命令同时启动所有服务：

| 应用           | 地址                  |
| -------------- | --------------------- |
| Admin 管理后台 | http://localhost:3000 |
| WWW 营销网站   | http://localhost:3003 |
| Prisma Studio  | http://localhost:5555 |

也可以单独启动某个应用：

```bash
pnpm --filter @haivivi/admin dev
pnpm --filter @haivivi/www dev
```

## 项目结构

```
.
├── apps/
│   ├── admin/              # 管理后台应用 (Next.js :3000)
│   ├── api/               # 公开 API 服务 (Hono :3002)
│   └── www/                # 营销网站 (Next.js :3003)
├── packages/
│   ├── db/                 # 数据库 (Prisma ORM)
│   ├── services/
│   │   └── haivivi/        # 业务服务层（供 admin/www 复用）
│   ├── ui/                 # UI 组件库 (shadcn/ui + Storybook)
│   ├── i18n/               # 国际化工具
│   ├── lib/                # 通用工具库
│   ├── seo/                # SEO 元数据与 JSON-LD
│   ├── next-config/        # Next.js 共享配置
│   └── typescript-config/  # TypeScript 共享配置
└── turbo/
    └── generators/         # Turborepo 代码生成器
```

## 架构概览

```
┌─────────────────┐     ┌─────────────────┐
│   apps/admin    │     │    apps/www     │
│   (Next.js)     │     │   (Next.js)     │
└────────┬────────┘     └────────┬────────┘
         │                       │
         └───────────┬───────────┘
                     │ 直接调用
                     ▼
         ┌─────────────────────┐
         │  packages/services  │
         │     /haivivi        │
         └──────────┬──────────┘
                    │ Prisma
                    ▼
         ┌─────────────────────┐
         │     PostgreSQL      │
         └─────────────────────┘
```

**关键设计原则：**

- 前端应用（admin/www）通过服务层直连数据库
- 服务层 (`packages/services/haivivi`) 封装业务逻辑，供多个应用复用
- 无额外的内部 API 服务，减少网络开销

## 技术栈

- **框架**: Next.js 16 (App Router)
- **API**: Hono (api，公开 RESTful API)
- **包管理**: pnpm + Turborepo
- **UI**: Tailwind CSS + shadcn/ui
- **数据库**: PostgreSQL + Prisma
- **国际化**: 支持中文、英文、德语、法语、西班牙语、葡萄牙语

## 数据库开发

### 修改数据模型

编辑 `packages/db/prisma/schema.prisma`，然后生成迁移：

```bash
pnpm db:migrate --name <迁移名称>
```

命名建议使用蛇形命名法描述变更，例如：

```bash
pnpm db:migrate --name add_user_table
pnpm db:migrate --name add_avatar_to_user
```

该命令会：

1. 根据 schema 变更生成 SQL 迁移文件（`packages/db/prisma/migrations/`）
2. 在本地数据库上执行迁移
3. 重新生成 Prisma Client
4. 运行 seed 确保基础数据存在

### Seed 数据

`packages/db/prisma/seed.ts` 包含两部分：

1. **基础数据**：系统运行所必需的数据，所有环境都会执行
2. **Mock 数据**：仅在 `DB_SEED_MOCK=true` 时执行，用于开发和测试

Mock 数据位于 `packages/db/prisma/mock/`，使用固定 ID + 幂等写入，可安全多次运行。

- `pnpm db:seed` — 仅填充基础数据
- `pnpm db:setup` — 迁移 + 填充基础数据和 mock 数据（本地开发推荐）

### 部署时的数据库初始化

Helm chart 的 migration Job 会在每次部署时自动执行 `prisma migrate deploy` + `seed`，无需手动操作。

### 常用数据库命令

| 命令                         | 说明                                 |
| ---------------------------- | ------------------------------------ |
| `pnpm db:setup`              | 一键初始化：迁移 + 填充 mock 数据    |
| `pnpm db:migrate`            | 开发环境迁移（自动 generate + seed） |
| `pnpm db:migrate --name xxx` | 创建新迁移                           |
| `pnpm db:seed`               | 手动运行 seed（仅基础数据）          |
| `pnpm db:studio`             | 启动 Prisma Studio                   |

## 常用命令

| 命令               | 说明                                        |
| ------------------ | ------------------------------------------- |
| `pnpm dev`         | 启动所有服务（admin + www + Prisma Studio） |
| `pnpm build`       | 构建所有应用                                |
| `pnpm check`       | 代码规范检查（commit 时自动执行）           |
| `pnpm fix`         | 自动修复代码规范                            |
| `pnpm test`        | 运行单元测试                                |
| `pnpm e2e:setup`   | 安装 E2E 测试所需的浏览器（首次运行前执行） |
| `pnpm test:e2e`    | 运行 E2E 测试（自动启动 dev server）        |
| `pnpm test:report` | 查看 E2E 测试报告                           |
| `pnpm db:setup`    | 一键初始化数据库（迁移 + mock 数据）        |
| `pnpm db:migrate`  | 数据库迁移（开发）                          |
| `pnpm db:seed`     | 填充基础数据                                |
| `pnpm db:studio`   | 启动 Prisma Studio                          |
| `pnpm storybook`   | 启动 Storybook                              |

## 开发指南

详细的开发文档请查看 **[DEVELOPMENT.md](./DEVELOPMENT.md)**，包括：

- [数据库开发](./DEVELOPMENT.md#数据库开发) — 添加表结构、生成代码
- [服务层开发](./DEVELOPMENT.md#服务层开发) — 创建业务服务函数
- [Admin 前端开发](./DEVELOPMENT.md#admin-前端开发) — Server Component / Server Action 调用
- [服务启动与端口](./DEVELOPMENT.md#服务启动与端口) — 端口配置与修改

## 构建与部署

### 本地构建

```bash
pnpm build
```

### CI/CD 构建

```bash
pnpm build:ci
```

项目采用 Next.js standalone 部署模式：

```
CI 构建 (build:ci)  →  Docker 镜像  →  K8s Pod 运行时注入环境变量
```

- **CI 环境**使用 `compile` 模式跳过静态页面生成
- **K8s 运行时**通过 ConfigMap/Secrets 注入环境变量

## License

Private
