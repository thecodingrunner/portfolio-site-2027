# finnmoffett.com: a multi-stage build of the Next.js standalone server.
# Built by Coolify from this directory (base directory /frontend).
# Debian slim, not Alpine: sharp (next/image) and its memory allocator are
# happier on glibc.

# --- Dependencies: install once, cached until the lockfile changes ---------
FROM node:24-slim AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

# --- Build: the build fetches the Plex fonts from Google ------------------
FROM node:24-slim AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# public/ may not exist (git drops empty folders); the run stage copies it
RUN mkdir -p public && npm run build

# --- Run: only the standalone server, its static files and public/ --------
FROM node:24-slim AS run
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0

# The standalone server doesn't copy public/ or .next/static itself
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
COPY --from=build --chown=node:node /app/public ./public

# The official image's unprivileged user. It owns .next so the server can
# write its cache (optimised images) there.
USER node
EXPOSE 3000

# A static page through the locale proxy: proves the server and proxy run
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD ["node", "-e", "fetch('http://127.0.0.1:3000/en').then(r=>process.exit(r.ok?0:1),()=>process.exit(1))"]

CMD ["node", "server.js"]
