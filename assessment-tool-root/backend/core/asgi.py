# 1. Build Stage
FROM node:18-alpine AS builder

WORKDIR /app

# Copy package.json and lockfile first, install dependencies
COPY package.json package-lock.json* yarn.lock* ./
RUN \
  if [ -f yarn.lock ]; then yarn install; \
  else npm install; \
  fi

# Copy the rest of your source code and build it
COPY . .
RUN npm run build

# 2. Serve Stage
FROM nginx:alpine

# Copy the build output to Nginx’s html folder
COPY --from=builder /app/build /usr/share/nginx/html

# Expose port 80
EXPOSE 80

# Start Nginx in the foreground
CMD ["nginx", "-g", "daemon off;"]
