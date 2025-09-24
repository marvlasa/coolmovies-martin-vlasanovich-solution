# 🏗️ Arquitectura y Explicación Detallada del Proyecto CoolMovies

## 📋 Índice
1. [Visión General de la Arquitectura](#1-visión-general-de-la-arquitectura)
2. [Stack Tecnológico y Justificación](#2-stack-tecnológico-y-justificación)
3. [Arquitectura del Backend](#3-arquitectura-del-backend)
4. [Arquitectura del Frontend](#4-arquitectura-del-frontend)
5. [Gestión del Estado con Redux](#5-gestión-del-estado-con-redux)
6. [Flujo de Datos](#6-flujo-de-datos)
7. [Explicación del Código Paso a Paso](#7-explicación-del-código-paso-a-paso)
8. [Decisiones de Diseño y Justificaciones](#8-decisiones-de-diseño-y-justificaciones)

---

## 1. Visión General de la Arquitectura

El proyecto CoolMovies es una aplicación web de reseñas de películas que implementa una arquitectura moderna de **cliente-servidor** con las siguientes características:

```
┌─────────────────┐     ┌──────────────────┐     ┌─────────────────┐
│                 │     │                  │     │                 │
│   Frontend      │────▶│   GraphQL API    │────▶│   PostgreSQL    │
│   (Next.js)     │     │  (PostGraphile)  │     │   Database      │
│                 │     │                  │     │                 │
└─────────────────┘     └──────────────────┘     └─────────────────┘
       │                         │                         │
       │                         │                         │
    Puerto 3000              Puerto 5001              Puerto 5432
    
    Contenedor:             Contenedor:              Contenedor:
    Node.js                 coolmovies-graphql       coolmovies-db
```

### Componentes Principales:

1. **Frontend (Next.js + React)**
   - Single Page Application con renderizado del lado del servidor
   - Gestión de estado con Redux Toolkit
   - Cliente Apollo para GraphQL
   - UI con Material-UI

2. **Backend (PostGraphile)**
   - API GraphQL auto-generada desde el esquema PostgreSQL
   - Sin necesidad de escribir resolvers manualmente
   - Introspección automática del esquema de base de datos

3. **Base de Datos (PostgreSQL)**
   - Almacenamiento persistente
   - Schema con tablas relacionales
   - Funciones personalizadas (ej: current_user)

---

## 2. Stack Tecnológico y Justificación

### Frontend

#### **Next.js 15 + React 19**
**¿Por qué?**
- **SSR/SSG**: Mejor SEO y performance inicial
- **Routing automático**: Simplifica la navegación
- **Optimizaciones de build**: Code splitting automático
- **API Routes**: Permite crear endpoints si fuera necesario
- **Developer Experience**: Hot reload, TypeScript integrado

#### **Redux Toolkit**
**¿Por qué?**
- **Gestión centralizada del estado**: Predecible y debuggeable
- **Redux DevTools**: Facilita el debugging
- **Reducción de boilerplate**: Comparado con Redux clásico
- **TypeScript first**: Excelente soporte de tipos
- **Inmutabilidad automática**: Con Immer integrado

#### **Apollo Client**
**¿Por qué?**
- **Cache inteligente**: Reduce peticiones al servidor
- **Gestión de estado del servidor**: Separado del estado UI
- **Optimistic UI**: Mejor experiencia de usuario
- **Integración con GraphQL**: Diseñado específicamente para GraphQL

#### **Material-UI (MUI)**
**¿Por qué?**
- **Componentes accesibles**: WCAG compliance
- **Theming robusto**: Personalización completa
- **Consistencia visual**: Design system probado
- **Responsive por defecto**: Mobile-first approach

### Backend

#### **PostGraphile**
**¿Por qué?**
- **Zero-code API**: GraphQL generado automáticamente desde PostgreSQL
- **Performance**: Queries optimizadas automáticamente
- **Real-time**: Soporte para subscriptions
- **Seguridad**: Row-level security de PostgreSQL
- **Plugins**: Extensible (como connection-filter)

#### **PostgreSQL**
**¿Por qué?**
- **ACID compliance**: Integridad de datos garantizada
- **Relaciones complejas**: Soporte completo para foreign keys
- **Funciones y triggers**: Lógica en la base de datos
- **Escalabilidad**: Probado en producción

#### **Docker + Docker Compose**
**¿Por qué?**
- **Entorno consistente**: "Works on my machine" eliminado
- **Fácil setup**: Un comando para levantar todo
- **Aislamiento**: Cada servicio en su contenedor
- **Portabilidad**: Deploy en cualquier lugar

---

## 3. Arquitectura del Backend

### Estructura de Directorios
```
coolmovies-backend/
├── db/
│   ├── Dockerfile          # Imagen personalizada de PostgreSQL
│   └── init/              # Scripts de inicialización
│       ├── 00-schema.sql  # Estructura de tablas
│       ├── 01-connect.sql # Configuración de conexión
│       └── 02-data.sql    # Datos semilla
├── graphql/
│   └── Dockerfile         # Imagen de PostGraphile
├── docker-compose.yml     # Orquestación de servicios
└── .env                   # Variables de entorno
```

### Base de Datos - Schema Explicado

```sql
-- Tabla de usuarios
create table users (
    id uuid default gen_random_uuid() primary key,
    name varchar not null
);
```
**Justificación**: 
- UUID como ID para evitar colisiones
- Simplicidad: solo nombre por ahora

```sql
-- Tabla de directores
create table movie_directors (
    id uuid default gen_random_uuid() primary key,
    name varchar not null,
    age integer not null
);
```
**Justificación**: 
- Entidad separada para normalización
- Permite múltiples películas por director

```sql
-- Tabla de películas
create table movies (
    id uuid default gen_random_uuid() primary key,
    title varchar not null,
    movie_director_id uuid references movie_directors,
    user_creator_id uuid references users,
    release_date date not null,
    img_url varchar not null
);
```
**Justificación**: 
- Relaciones con FK para integridad
- user_creator_id para auditoría
- img_url para UI visual

```sql
-- Tabla de reseñas
create table movie_reviews (
    id uuid default gen_random_uuid() primary key,
    title varchar not null,
    body text,
    rating integer,
    movie_id uuid references movies,
    user_reviewer_id uuid references users
);
```
**Justificación**: 
- Relación muchos-a-uno con películas
- Rating como integer para simplicidad
- Body como text para reseñas largas

### PostGraphile - Configuración

```dockerfile
# graphql/Dockerfile
FROM node:alpine
RUN npm install -g postgraphile
RUN npm install -g postgraphile-plugin-connection-filter
EXPOSE 5000
ENTRYPOINT ["postgraphile", "-n", "0.0.0.0"]
```

**Comando de inicio en docker-compose:**
```yaml
command: [
  "--connection", "${DATABASE_URL}",
  "--port", "5000",
  "--schema", "public",
  "--append-plugins", "postgraphile-plugin-connection-filter",
  "--enhance-graphiql",
  "--cors"
]
```

**Justificación de flags:**
- `--schema public`: Solo expone el schema público
- `--append-plugins`: Añade filtrado avanzado
- `--enhance-graphiql`: IDE mejorado para desarrollo
- `--cors`: Permite requests desde el frontend

---

## 4. Arquitectura del Frontend

### Estructura de Directorios
```
coolmovies-frontend/
├── src/
│   ├── pages/              # Rutas de Next.js
│   │   ├── _app.tsx       # Configuración global
│   │   ├── _document.tsx  # HTML personalizado
│   │   ├── index.tsx      # Página principal
│   │   └── reviews.tsx    # Página de reseñas
│   ├── store/             # Redux
│   │   ├── index.ts       # Configuración del store
│   │   ├── hooks.ts       # Hooks tipados
│   │   └── slices/        # Redux slices
│   │       ├── moviesSlice.ts
│   │       ├── reviewsSlice.ts
│   │       └── userSlice.ts
│   ├── config/            # Configuración
│   │   ├── environment.ts # Variables de entorno
│   │   └── graphql.ts     # Config de GraphQL
│   ├── theme/             # Tema de MUI
│   └── styles/            # CSS global
├── package.json           # Dependencias
└── tsconfig.json         # TypeScript config
```

### Configuración de la Aplicación (_app.tsx)

```tsx
export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <title>Movie Reviews App</title>
        <meta charSet="UTF-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>
      <Provider store={store}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <ApolloProvider client={client}>
            <Component {...pageProps} />
          </ApolloProvider>
        </ThemeProvider>
      </Provider>
    </>
  );
}
```

**Orden de Providers (importante):**
1. **Redux Provider**: Estado global disponible
2. **Theme Provider**: Tema consistente en toda la app
3. **CssBaseline**: Reset de CSS
4. **Apollo Provider**: Cliente GraphQL

### Apollo Client - Configuración

```tsx
const client = new ApolloClient({
  cache: new InMemoryCache({
    typePolicies: {
      Movie: {
        fields: {
          movieReviewsByMovieId: {
            merge(existing = { nodes: [] }, incoming) {
              return incoming;
            },
          },
        },
      },
    },
  }),
  uri: GRAPHQL_CONFIG.uri,
  defaultOptions: GRAPHQL_CONFIG.defaultOptions,
  connectToDevTools: process.env.NODE_ENV === 'development',
});
```

**Justificación:**
- **InMemoryCache**: Cache normalizado por IDs
- **typePolicies**: Control sobre merge de arrays
- **connectToDevTools**: Solo en desarrollo

---

## 5. Gestión del Estado con Redux

### Arquitectura de Redux

```
┌─────────────────────────────────────────────┐
│              Redux Store                     │
├─────────────────────────────────────────────┤
│                                             │
│  ┌─────────────┐  ┌─────────────┐         │
│  │   Movies    │  │   Reviews   │         │
│  │   Slice     │  │   Slice     │         │
│  │             │  │             │         │
│  │ - movies[]  │  │ - form      │         │
│  │ - selected  │  │ - dialog    │         │
│  │ - loading   │  │ - submitting│         │
│  └─────────────┘  └─────────────┘         │
│                                             │
│  ┌─────────────┐                           │
│  │    User     │                           │
│  │   Slice     │                           │
│  │             │                           │
│  │ - current   │                           │
│  └─────────────┘                           │
└─────────────────────────────────────────────┘
```

### Movies Slice

```typescript
interface MoviesState {
  movies: Movie[];           // Lista de películas (cache local)
  loading: boolean;          // Estado de carga
  error: string | null;      // Errores
  selectedMovie: Movie | null; // Película seleccionada para review
}
```

**Propósito**: 
- Almacenar película seleccionada para el diálogo
- No duplicar datos del cache de Apollo
- Estado UI específico de películas

### Reviews Slice

```typescript
interface ReviewsState {
  reviewForm: {
    title: string;
    body: string;
    rating: number;
  };
  isDialogOpen: boolean;
  submitting: boolean;
  submitError: string | null;
}
```

**Propósito**: 
- Gestionar el formulario de review
- Control del diálogo modal
- Estados de envío y errores

### User Slice

```typescript
interface UserState {
  currentUser: User | null;
  loading: boolean;
  error: string | null;
}
```

**Propósito**: 
- Almacenar usuario actual
- Usado para asignar reviews al usuario correcto

### ¿Por qué esta separación?

1. **Single Responsibility**: Cada slice tiene un propósito claro
2. **Escalabilidad**: Fácil añadir nuevas features
3. **Testing**: Cada slice se puede testear independientemente
4. **Performance**: Updates granulares, no re-renders innecesarios

---

## 6. Flujo de Datos

### Flujo de Lectura (Query)

```
Usuario → Reviews Page → useQuery(GET_MOVIES) → Apollo Client
                                                      ↓
                                                 GraphQL Server
                                                      ↓
                                                  PostgreSQL
                                                      ↓
                                                 GraphQL Server
                                                      ↓
                                                 Apollo Cache
                                                      ↓
                                                 React Component
```

### Flujo de Escritura (Mutation)

```
Usuario clicks "Add Review"
    ↓
Redux: setSelectedMovie() + setDialogOpen(true)
    ↓
Dialog Opens → Usuario llena formulario
    ↓
Redux: setReviewForm() actualiza campos
    ↓
Usuario clicks "Submit"
    ↓
Redux: setSubmitting(true)
    ↓
useMutation(CREATE_MOVIE_REVIEW)
    ↓
GraphQL Server → PostgreSQL INSERT
    ↓
refetchQueries: [GET_MOVIES]
    ↓
Apollo Cache Update
    ↓
Redux: reviewSubmittedSuccessfully()
    ↓
UI Updates con nueva review
```

---

## 7. Explicación del Código Paso a Paso

### 7.1 Página Principal (index.tsx)

```tsx
export default function Home() {
  return (
    <Container maxWidth="lg" sx={{ py: 4, textAlign: 'center' }}>
      <Typography variant="h2" component="h1" gutterBottom>
        Movie Reviews App
      </Typography>
      <Typography variant="h5" color="text.secondary" sx={{ mb: 4 }}>
        Simple app to view and add movie reviews
      </Typography>
      <Link href="/reviews" passHref>
        <Button variant="contained" size="large">
          View Movie Reviews
        </Button>
      </Link>
    </Container>
  );
}
```

**Explicación:**
1. **Container**: Centra el contenido con max-width
2. **Typography**: Componentes semánticos de MUI
3. **Link de Next.js**: Navegación client-side
4. **Button**: Lleva a la página principal

### 7.2 Página de Reviews - Query GraphQL

```tsx
const GET_MOVIES = gql`
  query AllMovies {
    allMovies {
      nodes {
        id
        title
        imgUrl
        releaseDate
        movieDirectorByMovieDirectorId {
          id
          name
          age
        }
        movieReviewsByMovieId {
          nodes {
            id
            title
            body
            rating
            userByUserReviewerId {
              id
              name
            }
          }
        }
      }
    }
  }
`;
```

**Explicación:**
1. **allMovies**: Query generada por PostGraphile
2. **nodes**: Patrón de paginación de GraphQL
3. **Relaciones**: PostGraphile genera automáticamente
   - `movieDirectorByMovieDirectorId`: JOIN con directores
   - `movieReviewsByMovieId`: JOIN con reviews
   - `userByUserReviewerId`: JOIN con usuarios

### 7.3 Componente de Reviews - Lógica Principal

```tsx
export default function Reviews() {
  // 1. Hooks de Redux
  const dispatch = useDispatch<AppDispatch>();
  const selectedMovie = useSelector((state: RootState) => state.movies.selectedMovie);
  const reviewForm = useSelector((state: RootState) => state.reviews.reviewForm);
  // ... más selectors

  // 2. Hooks de Apollo
  const { loading, error, data } = useQuery(GET_MOVIES);
  const [createReview] = useMutation(CREATE_MOVIE_REVIEW, {
    refetchQueries: [{ query: GET_MOVIES }],
  });

  // 3. Handler para abrir diálogo
  const handleAddReview = (movie: any) => {
    dispatch(setSelectedMovie(movie));    // Guarda película en Redux
    dispatch(setDialogOpen(true));        // Abre el diálogo
  };

  // 4. Handler para enviar review
  const handleSubmitReview = async () => {
    try {
      dispatch(setSubmitting(true));
      
      // Ejecuta mutation de GraphQL
      await createReview({
        variables: {
          input: {
            movieReview: {
              title: reviewForm.title,
              body: reviewForm.body,
              rating: reviewForm.rating,
              movieId: selectedMovie?.id,
              userReviewerId: currentUser?.id || "5f1e6707-7c3a-4acd-b11f-fd96096abd5a",
            }
          }
        }
      });
      
      dispatch(reviewSubmittedSuccessfully());
    } catch (err) {
      dispatch(setSubmitError(err.message));
    }
  };

  // 5. Render
  return (
    <Container>
      {/* Grid de películas */}
      <Grid container spacing={3}>
        {movies.map((movie) => (
          <Grid item xs={12} md={6} lg={4} key={movie.id}>
            <MovieCard movie={movie} onAddReview={handleAddReview} />
          </Grid>
        ))}
      </Grid>

      {/* Diálogo de review */}
      <ReviewDialog 
        open={isDialogOpen}
        movie={selectedMovie}
        onSubmit={handleSubmitReview}
      />
    </Container>
  );
}
```

### 7.4 Mutation de GraphQL

```tsx
const CREATE_MOVIE_REVIEW = gql`
  mutation CreateMovieReview($input: CreateMovieReviewInput!) {
    createMovieReview(input: $input) {
      movieReview {
        id
        title
        body
        rating
        movieByMovieId {
          id
          title
        }
        userByUserReviewerId {
          id
          name
        }
      }
    }
  }
`;
```

**Estructura del Input:**
```typescript
{
  input: {
    movieReview: {
      title: string,
      body: string,
      rating: number,
      movieId: uuid,
      userReviewerId: uuid
    }
  }
}
```

### 7.5 Configuración del Entorno

```typescript
// environment.ts
export const environment = {
  graphqlUrl: getEnvVar('NEXT_PUBLIC_GRAPHQL_URL', 'http://localhost:5001/graphql'),
  schemaUrl: getEnvVar('CODEGEN_SCHEMA_PATH', 'http://localhost:5001/graphql'),
  // ...
};

// Validación
const validateEnvironment = () => {
  try {
    new URL(environment.graphqlUrl);
  } catch {
    errors.push(`Invalid NEXT_PUBLIC_GRAPHQL_URL`);
  }
  // ...
};
```

**Justificación:**
1. **Centralización**: Un solo lugar para todas las env vars
2. **Validación**: Fail fast si hay errores
3. **Type safety**: Interface TypeScript
4. **Defaults**: Valores por defecto para desarrollo

---

## 8. Decisiones de Diseño y Justificaciones

### 8.1 Separación Estado UI vs Estado Servidor

**Decisión**: Redux para UI, Apollo para datos del servidor

**Justificación**:
- **Redux**: Estados del formulario, diálogos, loading UI-específico
- **Apollo**: Datos de películas, reviews, usuarios
- **Beneficio**: Cada herramienta hace lo que mejor sabe hacer

### 8.2 PostGraphile vs API REST/GraphQL Manual

**Decisión**: PostGraphile para auto-generar la API

**Justificación**:
- **Velocidad**: API lista en minutos
- **Consistencia**: Sigue convenciones de GraphQL
- **Mantenimiento**: Cambios en DB se reflejan automáticamente
- **Trade-off**: Menos control sobre la API, pero aceptable para este caso

### 8.3 Material-UI con Tema Personalizado

**Decisión**: Cambiar colores default (azul → púrpura/ámbar)

**Justificación**:
- **Diferenciación**: No parecer otra app MUI genérica
- **Consistencia**: Theme system garantiza coherencia
- **Accesibilidad**: Colores cumplen con contraste WCAG

### 8.4 UUIDs vs IDs Incrementales

**Decisión**: UUIDs para todas las primary keys

**Justificación**:
- **Seguridad**: No se pueden enumerar recursos
- **Distribuido**: Preparado para sistemas distribuidos
- **Merging**: Facilita merge de datos de diferentes fuentes

### 8.5 Redux Toolkit vs Context API

**Decisión**: Redux Toolkit para gestión de estado

**Justificación**:
- **DevTools**: Debugging superior
- **Middleware**: Preparado para redux-observable si se necesita
- **Escalabilidad**: Mejor para apps grandes
- **Time-travel**: Debugging histórico

### 8.6 TypeScript Estricto

**Decisión**: TypeScript con configuración estricta

**Justificación**:
- **Errores en compile-time**: Menos bugs en producción
- **Refactoring seguro**: IDE puede refactorizar con confianza
- **Documentación viva**: Types sirven como documentación
- **Developer experience**: Autocompletado superior

### 8.7 Docker Compose para Desarrollo

**Decisión**: Todo el backend en contenedores

**Justificación**:
- **Onboarding rápido**: Nuevo dev productivo en minutos
- **Paridad dev/prod**: Mismo entorno en todos lados
- **Aislamiento**: No conflictos con otros proyectos
- **Versionado**: Versiones específicas de PostgreSQL y Node

### 8.8 Testing Strategy

**Decisión**: Jest + React Testing Library

**Justificación**:
- **Testing de comportamiento**: No detalles de implementación
- **Accesibilidad**: RTL promueve queries accesibles
- **Mocking fácil**: Apollo MockedProvider para GraphQL

---

## Conclusión

Esta arquitectura balancea:
- **Productividad del desarrollador** (PostGraphile, MUI)
- **Mantenibilidad** (TypeScript, Redux structure)
- **Performance** (Next.js SSR, Apollo cache)
- **Experiencia de usuario** (Optimistic updates, loading states)

Es una arquitectura **production-ready** que puede escalar tanto en features como en tráfico, manteniendo la simplicidad donde es posible y añadiendo complejidad solo donde aporta valor real.