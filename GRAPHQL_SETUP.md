# 🎬 Configuración GraphQL - CoolMovies

Este documento explica cómo conectar el frontend con el backend GraphQL.

## 🏗️ Arquitectura

- **Backend**: PostgreSQL + PostGraphile (GraphQL automático)
- **Frontend**: Next.js + Apollo Client
- **Puerto Backend**: 5001
- **Puerto Frontend**: 3000

## 🚀 Pasos para ejecutar

### 1. Iniciar el Backend

```bash
cd coolmovies-backend
docker-compose up
```

Esto iniciará:
- PostgreSQL en puerto 5432
- PostGraphQL en puerto 5001

### 2. Configurar el Frontend

```bash
cd coolmovies-frontend
./scripts/setup-graphql.sh
```

O manualmente:

```bash
# Generar tipos TypeScript
npm run graphql-types

# Iniciar el frontend
npm run dev
```

### 3. Verificar la conexión

- Frontend: http://localhost:3000
- GraphQL Playground: http://localhost:5001/graphql

## 📊 Datos disponibles

La base de datos incluye:

- **Usuarios**: Chrono, Ayla, Robo, Lucca, Marle
- **Directores**: George Lucas, Gareth Edwards  
- **Películas**: Star Wars: A New Hope, Rogue One
- **Reviews**: Varias reviews con ratings

## 🔧 Configuración

El frontend está configurado para conectarse automáticamente a:
- `http://localhost:5001/graphql` (GraphQL endpoint)

## 🐛 Troubleshooting

### Error: "Cannot connect to GraphQL"
- Verifica que el backend esté corriendo: `docker-compose ps`
- Revisa los logs: `docker-compose logs graphql`

### Error: "Schema not found"
- Ejecuta: `npm run graphql-types`
- Verifica que el backend esté accesible en http://localhost:5001/graphql

### Error: "CORS"
- El backend ya está configurado para permitir CORS desde localhost:3000

## 📝 Queries disponibles

```graphql
# Obtener todas las películas con reviews
query AllMovies {
  allMovies {
    nodes {
      id
      title
      imgUrl
      releaseDate
      movieDirectorByMovieDirectorId {
        name
        age
      }
      movieReviewsByMovieId {
        nodes {
          title
          body
          rating
          userByUserReviewerId {
            name
          }
        }
      }
    }
  }
}
```
