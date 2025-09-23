import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider, createTheme } from '@mui/material/styles';

const mockTheme = createTheme();
import MovieCard from '../MovieCard';
import type { Movie } from '../../../state';

const mockMovie: Movie = {
  id: '1',
  title: 'Test Movie',
  imgUrl: 'http://example.com/image.jpg',
  releaseDate: '2023-01-01',
  movieDirectorByDirectorId: {
    id: '1',
    name: 'Christopher Nolan',
  },
  movieReviewsByMovieId: {
    nodes: [
      {
        id: '1',
        title: 'Amazing Movie!',
        body: 'This movie was incredible with great cinematography.',
        rating: 5,
        userByUserReviewerId: {
          id: '1',
          name: 'John Doe',
        },
      },
      {
        id: '2',
        title: 'Good but long',
        body: 'Good movie but a bit too long for my taste.',
        rating: 4,
        userByUserReviewerId: {
          id: '2',
          name: 'Jane Smith',
        },
      },
    ],
  },
};

const mockOnAddReview = jest.fn();

const renderWithTheme = (component: React.ReactElement) => {
  return render(
    <ThemeProvider theme={mockTheme}>
      {component}
    </ThemeProvider>
  );
};

describe('MovieCard', () => {
  beforeEach(() => {
    mockOnAddReview.mockClear();
  });

  it('renders movie information correctly', () => {
    renderWithTheme(
      <MovieCard
        movie={mockMovie}
        onAddReview={mockOnAddReview}
        isSubmittingReview={false}
      />
    );

    expect(screen.getByText('Test Movie')).toBeInTheDocument();
    expect(screen.getByText('Directed by Christopher Nolan')).toBeInTheDocument();
    expect(screen.getByText('Released: 2022')).toBeInTheDocument();
    expect(screen.getByText('(4.5) • 2 reviews')).toBeInTheDocument();
  });

  it('displays correct average rating', () => {
    renderWithTheme(
      <MovieCard
        movie={mockMovie}
        onAddReview={mockOnAddReview}
        isSubmittingReview={false}
      />
    );

    // Average of 5 and 4 should be 4.5
    const ratingDisplay = screen.getByText('(4.5) • 2 reviews');
    expect(ratingDisplay).toBeInTheDocument();
  });

  it('shows/hides reviews when expand button is clicked', async () => {
    const user = userEvent.setup();
    
    renderWithTheme(
      <MovieCard
        movie={mockMovie}
        onAddReview={mockOnAddReview}
        isSubmittingReview={false}
      />
    );

    const expandButton = screen.getByRole('button', { name: /show reviews/i });
    
    // Reviews should not be visible initially
    expect(screen.queryByText('Amazing Movie!')).not.toBeInTheDocument();
    
    // Click to expand
    await user.click(expandButton);
    
    // Reviews should now be visible
    expect(screen.getByText('Amazing Movie!')).toBeInTheDocument();
    expect(screen.getByText('Good but long')).toBeInTheDocument();
    
    // Click to collapse
    const hideButton = screen.getByRole('button', { name: /hide reviews/i });
    await user.click(hideButton);
    
    // Reviews should be hidden again
    await waitFor(() => {
      expect(screen.queryByText('Amazing Movie!')).not.toBeInTheDocument();
    });
  });

  it('opens add review dialog when Add Review button is clicked', async () => {
    const user = userEvent.setup();
    
    renderWithTheme(
      <MovieCard
        movie={mockMovie}
        onAddReview={mockOnAddReview}
        isSubmittingReview={false}
      />
    );

    const addReviewButton = screen.getByRole('button', { name: /add review for test movie/i });
    await user.click(addReviewButton);

    expect(screen.getByText('Add Review for "Test Movie"')).toBeInTheDocument();
  });

  it('disables Add Review button when submitting', () => {
    renderWithTheme(
      <MovieCard
        movie={mockMovie}
        onAddReview={mockOnAddReview}
        isSubmittingReview={true}
      />
    );

    const addReviewButton = screen.getByRole('button', { name: /add review for test movie/i });
    expect(addReviewButton).toBeDisabled();
  });

  it('handles movie without reviews correctly', () => {
    const movieWithoutReviews = {
      ...mockMovie,
      movieReviewsByMovieId: { nodes: [] },
    };

    renderWithTheme(
      <MovieCard
        movie={movieWithoutReviews}
        onAddReview={mockOnAddReview}
        isSubmittingReview={false}
      />
    );

    expect(screen.getByText('(0.0) • 0 reviews')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /show reviews/i })).not.toBeInTheDocument();
  });

  it('handles movie without director correctly', () => {
    const movieWithoutDirector = {
      ...mockMovie,
      movieDirectorByDirectorId: undefined,
    };

    renderWithTheme(
      <MovieCard
        movie={movieWithoutDirector}
        onAddReview={mockOnAddReview}
        isSubmittingReview={false}
      />
    );

    expect(screen.queryByText(/directed by/i)).not.toBeInTheDocument();
  });

  it('has proper accessibility attributes', () => {
    renderWithTheme(
      <MovieCard
        movie={mockMovie}
        onAddReview={mockOnAddReview}
        isSubmittingReview={false}
      />
    );

    const movieCard = screen.getByRole('article', { name: /movie: test movie/i });
    expect(movieCard).toBeInTheDocument();

    const movieImage = screen.getByRole('img', { name: /test movie poster/i });
    expect(movieImage).toBeInTheDocument();

    const ratingComponent = screen.getByLabelText(/average rating: 4.5 out of 5 stars/i);
    expect(ratingComponent).toBeInTheDocument();
  });
});
