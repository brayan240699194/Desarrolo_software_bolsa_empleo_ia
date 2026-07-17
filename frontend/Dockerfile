# ============================================
# Frontend Dockerfile
# ============================================

FROM node:20-alpine

WORKDIR /app

# Instalar dependencias
COPY package*.json ./
RUN npm install

# Copiar codigo fuente
COPY . .

# Compilar para produccion
RUN npm run build

# Exponer puerto
EXPOSE 3000

# Iniciar servidor
CMD ["npm", "start"]
