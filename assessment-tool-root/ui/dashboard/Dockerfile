# ui/dashboard/Dockerfile
########################################
# 1) Build stage – compile React
########################################
FROM node:18-alpine AS builder
WORKDIR /app

# copy package files
COPY package.json package-lock.json* ./

# install dependencies with compatible versions
RUN npm install --legacy-peer-deps --no-audit \
    ajv@^8.0.0 \
    ajv-keywords@^5.0.0 \
    schema-utils@^4.0.0

# install the rest of dependencies
RUN npm install --legacy-peer-deps --no-audit

ARG REACT_APP_API_BASE
ENV REACT_APP_API_BASE=$REACT_APP_API_BASE

# copy in your React source & build it
COPY . .

# DEBUG: verify the files exist in the image
RUN echo "=== ls src ===" && ls -la src || true \
 && echo "=== find Sidebar ===" && find /app -maxdepth 4 -type f -iname 'Sidebar*' -print || true \
 && echo "=== find DashboardRouter ===" && find /app -maxdepth 4 -type f -iname 'DashboardRouter*' -print || true

RUN npm run build

########################################
# 2) Serve stage – Nginx for SPA
########################################
FROM nginx:alpine

RUN rm /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/nginx.conf
COPY --from=builder /app/build /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
