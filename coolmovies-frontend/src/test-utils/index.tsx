import React, { ReactElement } from 'react';
import { render, RenderOptions } from '@testing-library/react';
import { ThemeProvider } from '@mui/material/styles';
import { Provider as ReduxProvider } from 'react-redux';
import { ApolloProvider } from '@apollo/client';
import { configureStore } from '@reduxjs/toolkit';
import { createMockClient } from './mocks';
import { theme } from '../theme';

// Mock store setup
const createMockStore = () => {
  return configureStore({
    reducer: {
      // Add your reducers here for testing
      example: (state = {}, action) => state,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: false,
      }),
  });
};

// Test wrapper with all providers
const AllTheProviders: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const mockStore = createMockStore();
  const mockClient = createMockClient();

  return (
    <ThemeProvider theme={theme}>
      <ReduxProvider store={mockStore}>
        <ApolloProvider client={mockClient}>
          {children}
        </ApolloProvider>
      </ReduxProvider>
    </ThemeProvider>
  );
};

// Custom render function
const customRender = (
  ui: ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>
) => render(ui, { wrapper: AllTheProviders, ...options });

// Re-export everything
export * from '@testing-library/react';

// Override render method
export { customRender as render };

// Export test helpers
export { createMockStore };

// Common test data
export const mockMovie = {
  id: '1',
  title: 'Test Movie',
  imgUrl: 'https://example.com/poster.jpg',
  releaseDate: '2023-01-01',
  movieDirectorByMovieDirectorId: {
    id: '1',
    name: 'Test Director',
    age: 45,
  },
  movieReviewsByMovieId: {
    nodes: [
      {
        id: '1',
        title: 'Great movie!',
        body: 'This is an excellent movie with great acting.',
        rating: 5,
        userByUserReviewerId: {
          id: '1',
          name: 'Test User',
        },
      },
      {
        id: '2',
        title: 'Good but not great',
        body: 'The movie was okay, but could have been better.',
        rating: 3,
        userByUserReviewerId: {
          id: '2',
          name: 'Another User',
        },
      },
    ],
  },
};

export const mockUser = {
  id: '1',
  name: 'Test User',
  email: 'test@example.com',
};