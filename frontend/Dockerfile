# ==========================================
# GigFlow Frontend - Multi-stage Dockerfile
# Stage 1: Build Frontend with Vite
# ==========================================
FROM node:20-alpine AS builder

WORKDIR /app

# Define build arguments for Vite environment variables
ARG VITE_API_URL=/api
ARG VITE_SOCKET_URL=/

# Expose build arguments to build environment
ENV VITE_API_URL=$VITE_API_URL
ENV VITE_SOCKET_URL=$VITE_SOCKET_URL

# Copy package manifests and install dependencies
COPY package*.json ./
RUN npm ci

# Copy source code and build production distribution
COPY . .
RUN npm run build

# ==========================================
# Stage 2: Serve production bundle with Nginx
# ==========================================
FROM nginx:alpine AS runner

# Remove default nginx static content
RUN rm -rf /usr/share/nginx/html/*

# Copy custom Nginx configuration with SPA fallback & reverse proxy headers
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy compiled frontend assets from builder stage
COPY --from=builder /app/dist /usr/share/nginx/html

# Expose web server port
EXPOSE 80

# Start Nginx in foreground
CMD ["nginx", "-g", "daemon off;"]
