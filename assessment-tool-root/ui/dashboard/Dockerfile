# ui/dashboard/Dockerfile
########################################
# 1) Build stage – compile React
########################################
FROM node:18-alpine AS builder
WORKDIR /app

# copy lockfiles & manifest
COPY package.json package-lock.json* yarn.lock* ./

# ensure TS is present (CRA needs it)
RUN npm install typescript --legacy-peer-deps --no-audit

# pin / patch schema-utils deps if needed
RUN npm install --legacy-peer-deps --no-audit ajv@^6.12.6 ajv-keywords@^3.5.2

# improve network resilience
RUN npm config set fetch-retries 5 \
 && npm config set fetch-retry-factor 2 \
 && npm config set fetch-retry-mintimeout 20000 \
 && npm config set fetch-retry-maxtimeout 120000



# install everything
RUN npm install --legacy-peer-deps --no-audit

ARG REACT_APP_API_BASE
ENV REACT_APP_API_BASE=$REACT_APP_API_BASE

# copy in your React source & build it
COPY . .
RUN npm run build

########################################
# 2) Serve stage – Nginx for SPA
########################################
FROM nginx:alpine

# drop default vhost
RUN rm /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/conf.d/default.conf

# copy the compiled React into nginx’s html root
COPY --from=builder /app/build /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
