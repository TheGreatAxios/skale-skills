FROM oven/bun:1
WORKDIR /app

COPY package.json ./
RUN bun install --production

COPY skills/ ./skills/
COPY server/ ./server/
COPY tsconfig.json ./

EXPOSE 3001
ENV PORT=3001

CMD ["bun", "run", "server/index.ts"]
