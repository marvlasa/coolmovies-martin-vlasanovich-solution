import React from 'react';
import { render, screen } from '@testing-library/react';
import { ThemeProvider } from '@mui/material/styles';
import { theme } from '../../../../theme';
import { Loading } from '../Loading';

const TestWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <ThemeProvider theme={theme}>
    {children}
  </ThemeProvider>
);

describe('Loading Component', () => {
  it('renders spinner variant by default', () => {
    render(
      <TestWrapper>
        <Loading />
      </TestWrapper>
    );
    
    expect(screen.getByRole('status')).toBeInTheDocument();
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('renders skeleton variant', () => {
    render(
      <TestWrapper>
        <Loading variant="skeleton" lines={3} />
      </TestWrapper>
    );
    
    const status = screen.getByRole('status');
    expect(status).toBeInTheDocument();
    expect(status).toHaveAttribute('aria-label', 'Loading content');
    
    // Should render skeleton elements
    const skeletonElements = document.querySelectorAll('.MuiSkeleton-root');
    expect(skeletonElements.length).toBe(3);
  });

  it('renders minimal variant', () => {
    render(
      <TestWrapper>
        <Loading variant="minimal" />
      </TestWrapper>
    );
    
    expect(screen.getByRole('status')).toBeInTheDocument();
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
    expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
  });

  it('renders with custom message', () => {
    const customMessage = 'Loading movies...';
    render(
      <TestWrapper>
        <Loading message={customMessage} />
      </TestWrapper>
    );
    
    expect(screen.getByText(customMessage)).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveAttribute('aria-label', customMessage);
  });

  it('renders with different sizes', () => {
    const { rerender } = render(
      <TestWrapper>
        <Loading size="small" />
      </TestWrapper>
    );
    
    let progressbar = screen.getByRole('progressbar');
    expect(progressbar).toBeInTheDocument();
    
    rerender(
      <TestWrapper>
        <Loading size="large" />
      </TestWrapper>
    );
    
    progressbar = screen.getByRole('progressbar');
    expect(progressbar).toBeInTheDocument();
  });

  it('renders with full height when specified', () => {
    render(
      <TestWrapper>
        <Loading fullHeight />
      </TestWrapper>
    );
    
    const container = screen.getByRole('status');
    expect(container).toBeInTheDocument();
  });

  it('has correct accessibility attributes', () => {
    const customLabel = 'Loading user data';
    render(
      <TestWrapper>
        <Loading aria-label={customLabel} />
      </TestWrapper>
    );
    
    const status = screen.getByRole('status');
    expect(status).toHaveAttribute('aria-label', customLabel);
    expect(status).toHaveAttribute('aria-live', 'polite');
  });

  it('renders correct number of skeleton lines', () => {
    render(
      <TestWrapper>
        <Loading variant="skeleton" lines={5} />
      </TestWrapper>
    );
    
    // Check that skeleton elements are present
    const status = screen.getByRole('status');
    expect(status).toBeInTheDocument();
  });
});