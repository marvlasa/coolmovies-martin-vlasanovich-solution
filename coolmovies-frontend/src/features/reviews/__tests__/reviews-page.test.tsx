import React from 'react';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { ThemeProvider, createTheme } from '@mui/material/styles';

const mockTheme = createTheme();
import ReviewsPage from '../../../pages/reviews';
import { reviewsReducer } from '../state';

// Mock the Apollo Client and Redux Observable dependencies
const mockStore = configureStore({
  reducer: {
    reviews: reviewsReducer,
    example: (state = { value: 0, sideEffectCount: 0 }) => state,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

const renderWithProviders = (component: React.ReactElement) => {
  return render(
    <Provider store={mockStore}>
      <ThemeProvider theme={mockTheme}>
        {component}
      </ThemeProvider>
    </Provider>
  );
};

// Mock the reviews feature component
jest.mock('../', () => ({
  Reviews: () => <div data-testid="reviews-component">Reviews Component</div>,
}));

describe('Reviews Page', () => {
  it('renders the Reviews component', () => {
    renderWithProviders(<ReviewsPage />);
    
    expect(screen.getByTestId('reviews-component')).toBeInTheDocument();
  });
});
