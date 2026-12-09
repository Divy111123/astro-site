# Stage 1: Build the React + Vite frontend
FROM node:20-alpine AS client-builder

WORKDIR /app/client

COPY client/package*.json ./
RUN npm ci

COPY client/ ./
RUN npm run build

# Stage 2: Production Node.js + Express backend serving the built frontend
FROM node:20-alpine AS production

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=5000

# Install server production dependencies
COPY server/package*.json ./server/
RUN cd server && npm ci --omit=dev

# Copy backend source and built frontend assets
COPY server/ ./server/
COPY --from=client-builder /app/client/dist ./client/dist

# Ensure database directory exists and is writable
RUN mkdir -p /app/server/data

EXPOSE 5000

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://localhost:5000/api/health || exit 1

CMD ["node", "server/index.js"]
