#!/bin/bash

# Script para configurar GraphQL y generar tipos
echo "🚀 Configurando GraphQL para CoolMovies..."

# Verificar que el backend esté corriendo
echo "📡 Verificando conexión con el backend..."
if curl -s http://localhost:5001/graphql > /dev/null; then
    echo "✅ Backend GraphQL está corriendo en http://localhost:5001/graphql"
else
    echo "❌ Backend GraphQL no está disponible en http://localhost:5001/graphql"
    echo "💡 Asegúrate de que el backend esté corriendo con: cd coolmovies-backend && docker-compose up"
    exit 1
fi

# Generar tipos TypeScript
echo "🔧 Generando tipos TypeScript desde el esquema GraphQL..."
npm run graphql-types

echo "✅ Configuración completada!"
echo ""
echo "📋 Próximos pasos:"
echo "1. Ejecuta 'npm run dev' para iniciar el frontend"
echo "2. Visita http://localhost:3000 para ver la aplicación"
echo "3. Los datos ahora vienen de la base de datos PostgreSQL"
