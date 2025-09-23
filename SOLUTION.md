# 🎬 CoolMovies - Movie Reviews App

A simple and efficient application for viewing and adding movie reviews.

## 🚀 Implemented Features

### ✅ **Core Requirements**
1. **Movie reviews listing** - Display movies with their reviews
2. **Add reviews** - Add new reviews with rating and comments

### ✅ **Technical Requirements**
1. **🎨 Custom Theme** - Changed MUI default blue to purple (#8B5CF6) and amber (#F59E0B)
2. **🔧 Environment Variables** - GraphQL URL configured as `NEXT_PUBLIC_GRAPHQL_URL`
3. **🧪 Unit Tests** - 12 passing tests (Home, Reviews, Config)
4. **♿ Accessibility** - WCAG 2.1 compliance with aria-labels and alt text

## 🏗️ Simplified Architecture

After removing unnecessary complexity:

```
src/
├── config/          # GraphQL/environment configuration
├── generated/       # Auto-generated types
├── pages/           # Next.js pages
├── styles/          # Global CSS  
└── theme/           # Custom MUI theme
```

**🎯 Applied principle:** Simplicity over complexity - removed atomic design, Redux, and unnecessary complex features.

## 🛠️ Tech Stack

- **Frontend:** Next.js 15, React 18, TypeScript
- **UI:** Material-UI (MUI) with custom theme
- **GraphQL:** Apollo Client for queries and mutations
- **Backend:** PostGraphile + PostgreSQL
- **Testing:** Jest + React Testing Library
- **Container:** Docker + Docker Compose

## 🚀 How to Run

### **Backend (Docker):**
```bash
cd coolmovies-backend
docker-compose up
```

### **Frontend:**
```bash
cd coolmovies-frontend
npm install
npm run dev
```

### **Tests:**
```bash
npm test
```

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

## 📝 Design Decisions

1. **Single component** for reviews instead of atomic design
2. **No Redux** - Apollo Client handles global state
3. **Simple mocks** in tests instead of complex MockProviders
4. **Centralized environment variables** with validation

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
