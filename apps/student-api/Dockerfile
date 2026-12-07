FROM node:20-alpine
ARG APP_VERSION=v1
ENV NODE_ENV=production PORT=3000 APP_VERSION=${APP_VERSION}
WORKDIR /app
COPY server.js ./server.js
USER node
EXPOSE 3000
HEALTHCHECK --interval=10s --timeout=3s --start-period=5s --retries=5 \
  CMD node -e "fetch('http://127.0.0.1:3000/api/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
CMD ["node", "server.js"]
