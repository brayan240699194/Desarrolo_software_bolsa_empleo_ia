# ============================================
# Backend Dockerfile
# ============================================

FROM node:20-alpine

WORKDIR /app

# Instalar dependencias
COPY package*.json ./
RUN npm install

# Copiar codigo fuente
COPY . .

# Compilar TypeScript
RUN npm run build

# Exponer puerto
EXPOSE 3001

# Iniciar servidor
CMD ["node", "dist/server.js"]
