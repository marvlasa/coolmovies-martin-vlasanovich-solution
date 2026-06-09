import { render, screen } from '@testing-library/react';
import { ThemeProvider } from '@mui/material/styles';
import { theme } from '../../theme';
import Home from '../../pages/index';

// Wrapper para MUI Theme
const ThemeWrapper = ({ children }: { children: React.ReactNode }) => (
  <ThemeProvider theme={theme}>{children}</ThemeProvider>
);

describe('Home Page', () => {
  it('renders the main heading', () => {
    render(
      <ThemeWrapper>
        <Home />
      </ThemeWrapper>
    );
    
    expect(screen.getByText('Movie Reviews App')).toBeInTheDocument();
  });

  it('renders the subtitle', () => {
    render(
      <ThemeWrapper>
        <Home />
      </ThemeWrapper>
    );
    
    expect(screen.getByText('Simple app to view and add movie reviews')).toBeInTheDocument();
  });

  it('renders the view reviews button', () => {
    render(
      <ThemeWrapper>
        <Home />
      </ThemeWrapper>
    );
    
    const button = screen.getByRole('button', { name: /view movie reviews/i });
    expect(button).toBeInTheDocument();
  });

  it('has correct link to reviews page', () => {
    render(
      <ThemeWrapper>
        <Home />
      </ThemeWrapper>
    );
    
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/reviews');
  });
});
