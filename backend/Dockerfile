# ==========================================
# GigFlow Backend - Multi-stage Dockerfile
# Stage 1: Production Dependencies
# ==========================================
FROM node:20-alpine AS dependencies

WORKDIR /app

# Copy dependency manifests
COPY package*.json ./

# Install only production dependencies (clean and minimal)
RUN npm ci --omit=dev

# ==========================================
# Stage 2: Production Runner
# ==========================================
FROM node:20-alpine AS runner

WORKDIR /app

# Set default production environment variables
ENV NODE_ENV=production
ENV PORT=5000

# Copy production dependencies and application source
COPY --from=dependencies --chown=node:node /app/node_modules ./node_modules
COPY --chown=node:node package*.json ./
COPY --chown=node:node src ./src

# Run as non-privileged node user for security
USER node

# Expose backend API port
EXPOSE 5000

# Start production server
CMD ["node", "src/server.js"]
