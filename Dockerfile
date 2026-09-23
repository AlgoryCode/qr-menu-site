# syntax=docker/dockerfile:1

ARG TARGETPLATFORM=linux/amd64

FROM --platform=$TARGETPLATFORM node:20-bookworm-slim AS base
WORKDIR /app

FROM base AS deps
COPY package.json package-lock.json ./
RUN npm ci

FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .

ENV NEXT_TELEMETRY_DISABLED=1

ARG APP_ENV=prod
ARG API_BASE_URL=https://prod.qrapi.algorycode.com
ARG QR_AGENT_BASE_URL=http://qr-agent:3200
ARG MENU_ASSET_PREFIX=/menu/menu-assets
ARG MENU_ASSET_REWRITE=/menu-assets
ARG MENU_PUBLIC_PATH_STRIP=0
ENV APP_ENV=${APP_ENV}
ENV API_BASE_URL=${API_BASE_URL}
ENV QR_AGENT_BASE_URL=${QR_AGENT_BASE_URL}
ENV MENU_ASSET_PREFIX=${MENU_ASSET_PREFIX}
ENV MENU_ASSET_REWRITE=${MENU_ASSET_REWRITE}
ENV MENU_PUBLIC_PATH_STRIP=${MENU_PUBLIC_PATH_STRIP}

RUN npm run build

FROM base AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

ARG QR_AGENT_BASE_URL=http://qr-agent:3200
ENV QR_AGENT_BASE_URL=${QR_AGENT_BASE_URL}

ARG MENU_PUBLIC_PATH_STRIP=0
ENV MENU_PUBLIC_PATH_STRIP=${MENU_PUBLIC_PATH_STRIP}

RUN groupadd --system --gid 1001 nodejs \
  && useradd --system --uid 1001 --gid nodejs nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

CMD ["node", "server.js"]
