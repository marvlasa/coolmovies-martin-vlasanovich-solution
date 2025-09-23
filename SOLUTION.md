# 🎬 CoolMovies - Movie Reviews App

A comprehensive movie reviews application with Redux state management and GraphQL integration.

## 🚀 Implemented Features

### ✅ **Core Requirements**
1. **Movie reviews listing** - Display movies with their reviews
2. **Add reviews** - Add new reviews with rating and comments
3. **🔄 Redux State Management** - Centralized state management for UI interactions

### ✅ **Technical Requirements**
1. **🎨 Custom Theme** - Changed MUI default blue to purple (#8B5CF6) and amber (#F59E0B)
2. **🔧 Environment Variables** - GraphQL URL configured as `NEXT_PUBLIC_GRAPHQL_URL`
3. **🧪 Unit Tests** - 12 passing tests (Home, Reviews, Config)
4. **♿ Accessibility** - WCAG 2.1 compliance with aria-labels and alt text
5. **🗃️ Redux Integration** - Redux Toolkit for state management with proper TypeScript support

## 🏗️ Redux-Enhanced Architecture

Built with modern best practices:

```
src/
├── config/          # GraphQL/environment configuration
├── generated/       # Auto-generated types
├── pages/           # Next.js pages with Redux integration
├── store/           # Redux store, slices, and hooks
│   ├── slices/      # Redux Toolkit slices (movies, reviews, user)
│   ├── hooks.ts     # Typed Redux hooks
│   └── index.ts     # Store configuration
├── styles/          # Global CSS  
└── theme/           # Custom MUI theme
```

**🎯 Applied principle:** Redux for UI state, GraphQL for server state - clean separation of concerns.

## 🛠️ Tech Stack

- **Frontend:** Next.js 15, React 18, TypeScript
- **State Management:** Redux Toolkit + React-Redux
- **UI:** Material-UI (MUI) with custom theme
- **GraphQL:** Apollo Client for queries and mutations
- **Backend:** PostGraphile + PostgreSQL
- **Testing:** Jest + React Testing Library
- **Container:** Docker + Docker Compose

## 🚀 How to Run

### **Prerequisites:**
- Docker and Docker Compose installed
- Node.js 18+ installed

### **Step 1: Start the Backend**
```bash
cd coolmovies-backend
docker-compose up -d
```
*This starts PostgreSQL database and GraphQL server on port 5001*

### **Step 2: Install Frontend Dependencies**
```bash
cd coolmovies-frontend
npm install
```

### **Step 3: Start the Frontend**
```bash
npm run dev
```
*Frontend will be available at http://localhost:3000*

### **Step 4: Run Tests (Optional)**
```bash
npm test
```

### **Quick Start Commands:**
```bash
# Terminal 1 - Start backend
cd coolmovies-backend && docker-compose up -d

# Terminal 2 - Start frontend  
cd coolmovies-frontend && npm install && npm run dev
```

### **Verification:**
- Backend: http://localhost:5001/graphql (GraphiQL interface)
- Frontend: http://localhost:3000 (Landing page)
- Reviews: http://localhost:3000/reviews (Main functionality)

## 📱 Pages

- **`/`** - Landing page with button to reviews
- **`/reviews`** - Movie list with add review functionality

## 🔑 Environment Variables

```env
NEXT_PUBLIC_GRAPHQL_URL=http://localhost:5001/graphql
CODEGEN_SCHEMA_PATH=http://localhost:5001/graphql
```

## 🧪 Testing

- **Home Page Tests** - Rendering and navigation
- **Reviews Page Tests** - Core functionality with mocks
- **Config Tests** - Configuration validation

All tests passing ✅

## ♿ Accessibility

- Descriptive alt text on images
- aria-labels on interactive elements
- Proper heading hierarchy
- Keyboard navigation
- Adequate color contrast

## 🎨 UI/UX

- **Colors:** Purple primary, Amber secondary
- **Typography:** Inter as main font
- **Components:** Material-UI for consistency
- **Responsive:** Adaptive grid system

## 🗃️ Redux Implementation

### **Store Structure:**
- **Movies Slice** - Selected movie for review dialog
- **Reviews Slice** - Form state, dialog state, submission status
- **User Slice** - Current user information

### **State Management Strategy:**
- **Redux** manages UI state (forms, dialogs, loading states)
- **GraphQL** handles server state (data fetching, caching)
- **Clean separation** of concerns for maintainability

### **TypeScript Integration:**
- Fully typed Redux store with `RootState` and `AppDispatch`
- Custom hooks (`useAppDispatch`, `useAppSelector`)
- Type-safe reducers and actions

## 📝 Design Decisions

1. **Redux Toolkit** for modern Redux development
2. **Separation of concerns** - Redux for UI, GraphQL for data
3. **TypeScript everywhere** for type safety
4. **Centralized environment variables** with validation
5. **Component-level state** only for truly local UI state

## 📸 Demo - Reviews Feature

### Movie List View
![Movie Reviews List](screenshots/movie-list.png)
*Display of movies with ratings, reviews count, and "Add Review" buttons*

### Add Review Modal
![Add Review Modal](screenshots/add-review-modal.png)
*Modal form with title, rating selector, and review text area*

### Backend with Docker
![Docker Backend Logs](screenshots/docker-backend.png)
*PostGraphile and PostgreSQL running successfully in Docker containers*
---

**Developed by:** Martín Vlasanovich  
