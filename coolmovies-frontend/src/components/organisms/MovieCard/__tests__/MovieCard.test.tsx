import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { ThemeProvider } from '@mui/material/styles';
import { theme } from '../../../../theme';
import { MovieCard, Movie } from '../MovieCard';

const TestWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <ThemeProvider theme={theme}>
    {children}
  </ThemeProvider>
);

const mockMovie: Movie = {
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
        title: 'Great Movie',
        body: 'This is a great movie with excellent plot.',
        rating: 5,
        userByUserReviewerId: {
          id: '1',
          name: 'Test User',
        },
      },
      {
        id: '2',
        title: 'Good Movie',
        body: 'Decent movie, worth watching.',
        rating: 4,
        userByUserReviewerId: {
          id: '2',
          name: 'Another User',
        },
      },
    ],
  },
};

const mockOnAddReview = jest.fn();

describe('MovieCard Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders movie information correctly', () => {
    render(
      <TestWrapper>
        <MovieCard movie={mockMovie} onAddReview={mockOnAddReview} />
      </TestWrapper>
    );

    expect(screen.getByText('Test Movie')).toBeInTheDocument();
    expect(screen.getByText('Directed by Test Director')).toBeInTheDocument();
    expect(screen.getByText(/Released: \d{4}/)).toBeInTheDocument();
    expect(screen.getByText('2 reviews')).toBeInTheDocument();
  });

  it('calculates and displays average rating correctly', () => {
    render(
      <TestWrapper>
        <MovieCard movie={mockMovie} onAddReview={mockOnAddReview} />
      </TestWrapper>
    );

    // Average of 5 and 4 is 4.5
    expect(screen.getByText('(4.5/5)')).toBeInTheDocument();
  });

  it('shows "Add Review" button', () => {
    render(
      <TestWrapper>
        <MovieCard movie={mockMovie} onAddReview={mockOnAddReview} />
      </TestWrapper>
    );

    const addButton = screen.getByRole('button', { name: /add review for test movie/i });
    expect(addButton).toBeInTheDocument();
  });

  it('expands and collapses reviews', async () => {
    render(
      <TestWrapper>
        <MovieCard movie={mockMovie} onAddReview={mockOnAddReview} />
      </TestWrapper>
    );

    const expandButton = screen.getByRole('button', { name: /show reviews/i });
    
    // Reviews should not be visible initially
    expect(screen.queryByText('Great Movie')).not.toBeInTheDocument();
    
    // Click to expand
    fireEvent.click(expandButton);
    
    await waitFor(() => {
      expect(screen.getByText('Great Movie')).toBeInTheDocument();
      expect(screen.getByText('Good Movie')).toBeInTheDocument();
    });

    // Button text should change
    expect(screen.getByRole('button', { name: /hide reviews/i })).toBeInTheDocument();
  });

  it('handles movie without reviews', () => {
    const movieWithoutReviews: Movie = {
      ...mockMovie,
      movieReviewsByMovieId: { nodes: [] },
    };

    render(
      <TestWrapper>
        <MovieCard movie={movieWithoutReviews} onAddReview={mockOnAddReview} />
      </TestWrapper>
    );

    expect(screen.getByText('0 reviews')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /show reviews/i })).not.toBeInTheDocument();
  });

  it('handles movie without director', () => {
    const movieWithoutDirector: Movie = {
      ...mockMovie,
      movieDirectorByMovieDirectorId: undefined,
    };

    render(
      <TestWrapper>
        <MovieCard movie={movieWithoutDirector} onAddReview={mockOnAddReview} />
      </TestWrapper>
    );

    expect(screen.queryByText(/directed by/i)).not.toBeInTheDocument();
  });

  it('handles movie without release date', () => {
    const movieWithoutDate: Movie = {
      ...mockMovie,
      releaseDate: undefined,
    };

    render(
      <TestWrapper>
        <MovieCard movie={movieWithoutDate} onAddReview={mockOnAddReview} />
      </TestWrapper>
    );

    expect(screen.queryByText(/released:/i)).not.toBeInTheDocument();
  });

  it('opens add review dialog when button is clicked', () => {
    render(
      <TestWrapper>
        <MovieCard movie={mockMovie} onAddReview={mockOnAddReview} />
      </TestWrapper>
    );

    const addButton = screen.getByRole('button', { name: /add review for test movie/i });
    fireEvent.click(addButton);

    // The dialog should open (we can test for its title or form elements)
    // Note: This test might need adjustment based on AddReviewDialog implementation
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('has proper accessibility attributes', () => {
    render(
      <TestWrapper>
        <MovieCard movie={mockMovie} onAddReview={mockOnAddReview} />
      </TestWrapper>
    );

    // Card should have article role
    expect(screen.getByRole('article')).toBeInTheDocument();
    
    // Movie title should be a heading
    expect(screen.getByRole('heading', { name: 'Test Movie' })).toBeInTheDocument();
    
    // Rating should have aria-label
    const rating = screen.getByLabelText(/average rating: 4.5 out of 5 stars/i);
    expect(rating).toBeInTheDocument();
  });
});
