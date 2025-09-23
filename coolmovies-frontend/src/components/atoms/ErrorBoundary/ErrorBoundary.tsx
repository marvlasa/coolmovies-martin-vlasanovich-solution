import React, { Component, ReactNode } from 'react';
import { Box, Paper } from '@mui/material';
import { Typography, Button } from '../';
import { Error as ErrorIcon, Refresh } from '@mui/icons-material';
import { environment } from '../../../config/environment';

interface ErrorBoundaryProps {
  /** Child components */
  children: ReactNode;
  /** Fallback component to render on error */
  fallback?: ReactNode;
  /** Callback when error occurs */
  onError?: (error: Error, errorInfo: React.ErrorInfo) => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

/**
 * Error Boundary component following React error handling best practices
 * Provides graceful degradation and user-friendly error messages
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // Log error in development
    if (environment.isDevelopment) {
      console.error('ErrorBoundary caught an error:', error, errorInfo);
    }

    // Call optional error callback
    this.props.onError?.(error, errorInfo);

    // In production, you might want to send this to an error reporting service
    if (environment.isProduction) {
      // Example: logErrorToService(error, errorInfo);
    }
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: undefined });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <Paper
          elevation={1}
          sx={{
            p: 4,
            m: 2,
            textAlign: 'center',
            backgroundColor: 'error.light',
            color: 'error.contrastText',
          }}
          role="alert"
          aria-live="assertive"
        >
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
            <ErrorIcon sx={{ fontSize: 48, color: 'error.main' }} />
            
            <Typography variant="h5" level="h2" gutterBottom>
              Something went wrong
            </Typography>
            
            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 600 }}>
              We encountered an unexpected error. Please try refreshing the page or contact support if the problem persists.
            </Typography>

            {environment.isDevelopment && this.state.error && (
              <Box
                component="details"
                sx={{
                  mt: 2,
                  p: 2,
                  backgroundColor: 'grey.100',
                  borderRadius: 1,
                  width: '100%',
                  maxWidth: 600,
                  textAlign: 'left',
                }}
              >
                <Typography component="summary" variant="body2" sx={{ cursor: 'pointer', mb: 1 }}>
                  Error Details (Development)
                </Typography>
                <Typography
                  variant="caption"
                  component="pre"
                  sx={{
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-word',
                    color: 'error.main',
                  }}
                >
                  {this.state.error.message}
                  {'\n\n'}
                  {this.state.error.stack}
                </Typography>
              </Box>
            )}

            <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
              <Button
                variant="contained"
                color="primary"
                startIcon={<Refresh />}
                onClick={this.handleRetry}
                aria-label="Try again"
              >
                Try Again
              </Button>
              
              <Button
                variant="outlined"
                color="inherit"
                onClick={() => window.location.reload()}
                aria-label="Refresh page"
              >
                Refresh Page
              </Button>
            </Box>
          </Box>
        </Paper>
      );
    }

    return this.props.children;
  }
}