import { render, screen } from '@testing-library/react';
import { ThemeProvider } from '@mui/material/styles';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { theme } from '../../theme';
import moviesReducer from '../../store/slices/moviesSlice';
import reviewsReducer from '../../store/slices/reviewsSlice';
import userReducer from '../../store/slices/userSlice';

// Mock Apollo Client hooks para evitar problemas complejos
jest.mock('@apollo/client', () => ({
  useQuery: () => ({
    loading: false,
    error: null,
    data: {
      allMovies: {
        nodes: [
          {
            id: '1',
            title: 'Test Movie',
            imgUrl: 'test-image.jpg',
            releaseDate: '2023-01-01',
            movieDirectorByMovieDirectorId: {
              id: '1',
              name: 'Test Director',
              age: 50
            },
            movieReviewsByMovieId: {
              nodes: [
                {
                  id: '1',
                  title: 'Great Movie',
                  body: 'Amazing film!',
                  rating: 5,
                  userByUserReviewerId: {
                    id: '1',
                    name: 'Test User'
                  }
                }
              ]
            }
          }
        ]
      }
    }
  }),
  useMutation: () => [
    jest.fn(),
    { loading: false, error: null }
  ],
  gql: (template: TemplateStringsArray) => template[0]
}));

// Import después de los mocks
import Reviews from '../../pages/reviews';

// Create a test store for each test
const createTestStore = () => configureStore({
  reducer: {
    movies: moviesReducer,
    reviews: reviewsReducer,
    user: userReducer,
  },
});

const TestWrapper = ({ children }: { children: React.ReactNode }) => {
  const store = createTestStore();
  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        {children}
      </ThemeProvider>
    </Provider>
  );
};

describe('Reviews Page', () => {
  it('renders the page title', () => {
    render(
      <TestWrapper>
        <Reviews />
      </TestWrapper>
    );
    
    expect(screen.getByText('Movie Reviews')).toBeInTheDocument();
  });

  it('renders movie information', () => {
    render(
      <TestWrapper>
        <Reviews />
      </TestWrapper>
    );
    
    expect(screen.getByText('Test Movie')).toBeInTheDocument();
    expect(screen.getByText('Director: Test Director')).toBeInTheDocument();
  });

  it('renders add review buttons', () => {
    render(
      <TestWrapper>
        <Reviews />
      </TestWrapper>
    );
    
    const addButtons = screen.getAllByText('Add Review');
    expect(addButtons.length).toBeGreaterThan(0);
  });

  it('displays existing reviews', () => {
    render(
      <TestWrapper>
        <Reviews />
      </TestWrapper>
    );
    
    expect(screen.getByText('Great Movie')).toBeInTheDocument();
    expect(screen.getByText('Amazing film!')).toBeInTheDocument();
    expect(screen.getByText('- Test User')).toBeInTheDocument();
  });

  it('shows review count', () => {
    render(
      <TestWrapper>
        <Reviews />
      </TestWrapper>
    );
    
    expect(screen.getByText('1 review')).toBeInTheDocument();
  });
});
