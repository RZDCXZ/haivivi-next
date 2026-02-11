# syntax=docker/dockerfile:1

# ===========================================
# Haivivi Public API Dockerfile
# 外部公开 API 的生产镜像
# ===========================================

FROM harbor.36node.com/common/node:22-alpine3.23 AS runner

WORKDIR /app

# 设置生产环境变量
ENV NODE_ENV=production
ENV PORT=3002

# 创建非 root 用户
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 apiuser

# 复制构建产物
COPY apps/api/dist ./dist
COPY apps/api/package.json ./

# 设置正确的权限
RUN chown -R apiuser:nodejs /app

USER apiuser

EXPOSE 3002

CMD ["node", "dist/index.js"]
