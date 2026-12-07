FROM node:22-bookworm-slim

WORKDIR /app

RUN npm init -y \
    && npm install pyodide@314.0.7 \
    && npm install --save-dev typescript @types/node@22

COPY pyodide01.ts .

RUN npx tsc pyodide01.ts \
    --target ES2022 \
    --module Node16 \
    --types node \
    --skipLibCheck

CMD ["node", "pyodide01.js"]
