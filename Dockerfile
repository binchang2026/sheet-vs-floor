# factory-calc: MCP server over stdio. One file, no packages, no network.
FROM node:22-slim
WORKDIR /app
COPY agent/factory-calc.js .
USER node
CMD ["node", "factory-calc.js"]
