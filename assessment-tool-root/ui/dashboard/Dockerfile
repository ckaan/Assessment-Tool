# 1. Build stage
FROM node:18-alpine AS builder
WORKDIR /app

# 2. Install dependencies
COPY package.json package-lock.json* yarn.lock* ./
RUN \
  if [ -f yarn.lock ]; then yarn install; \
  else npm install; \
  fi

# 3. Build the React app
COPY . .
RUN npm run build

# 4. Serve stage
FROM nginx:alpine
COPY --from=builder /app/build /usr/share/nginx/html

# 5. Expose port
EXPOSE 80

# 6. Run Nginx
CMD ["nginx", "-g", "daemon off;"]
