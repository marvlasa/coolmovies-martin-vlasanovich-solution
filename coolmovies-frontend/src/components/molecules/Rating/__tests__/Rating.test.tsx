import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { ThemeProvider } from '@mui/material/styles';
import { theme } from '../../../../theme';
import { Rating } from '../Rating';

const TestWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <ThemeProvider theme={theme}>
    {children}
  </ThemeProvider>
);

describe('Rating Component', () => {
  it('renders with default props', () => {
    render(
      <TestWrapper>
        <Rating value={3} />
      </TestWrapper>
    );
    
    const rating = screen.getByRole('img', { name: /3 out of 5 stars/i });
    expect(rating).toBeInTheDocument();
    expect(screen.getByText('(3/5)')).toBeInTheDocument();
  });

  it('renders without value display when showValue is false', () => {
    render(
      <TestWrapper>
        <Rating value={4} showValue={false} />
      </TestWrapper>
    );
    
    const rating = screen.getByRole('img');
    expect(rating).toBeInTheDocument();
    expect(screen.queryByText('(4/5)')).not.toBeInTheDocument();
  });

  it('renders with custom max value', () => {
    render(
      <TestWrapper>
        <Rating value={8} max={10} />
      </TestWrapper>
    );
    
    expect(screen.getByText('(8/10)')).toBeInTheDocument();
  });

  it('calls onChange when rating is changed', () => {
    const handleChange = jest.fn();
    
    render(
      <TestWrapper>
        <Rating value={3} readOnly={false} onChange={handleChange} />
      </TestWrapper>
    );
    
    const stars = screen.getAllByRole('radio');
    fireEvent.click(stars[4]); // Click 5th star (0-indexed)
    
    expect(handleChange).toHaveBeenCalled();
    expect(handleChange.mock.calls[0][0]).toBeGreaterThan(0);
  });

  it('does not call onChange when readOnly', () => {
    const handleChange = jest.fn();
    
    render(
      <TestWrapper>
        <Rating value={3} readOnly onChange={handleChange} />
      </TestWrapper>
    );
    
    // In read-only mode, stars are not interactive
    const ratingContainer = screen.getByRole('img');
    fireEvent.click(ratingContainer);
    
    expect(handleChange).not.toHaveBeenCalled();
  });

  it('has correct accessibility attributes', () => {
    render(
      <TestWrapper>
        <Rating value={4} aria-label="Movie rating" />
      </TestWrapper>
    );
    
    const rating = screen.getByRole('img', { name: /movie rating/i });
    expect(rating).toBeInTheDocument();
  });

  it('renders with different sizes', () => {
    const { rerender } = render(
      <TestWrapper>
        <Rating value={3} size="small" />
      </TestWrapper>
    );
    
    let rating = screen.getByRole('img');
    expect(rating).toHaveClass('MuiRating-sizeSmall');
    
    rerender(
      <TestWrapper>
        <Rating value={3} size="large" />
      </TestWrapper>
    );
    
    rating = screen.getByRole('img');
    expect(rating).toHaveClass('MuiRating-sizeLarge');
  });
});
