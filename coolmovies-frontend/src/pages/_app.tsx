import '../styles/globals.css';
import type { AppProps } from 'next/app';
import React, { FC, useMemo } from 'react';
import { Provider as ReduxProvider } from 'react-redux';
import Head from 'next/head';
import { createStore } from '../state';
import { ApolloClient, ApolloProvider, InMemoryCache } from '@apollo/client';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { theme } from '../theme';
import { GRAPHQL_CONFIG } from '../config/graphql';
import { environment } from '../config/environment';
import { ErrorBoundary } from '../components/atoms';

/**
 * Create Apollo Client with optimized cache configuration
 */
const createApolloClient = () => {
  return new ApolloClient({
    cache: new InMemoryCache({
      typePolicies: {
        Movie: {
          fields: {
            movieReviewsByMovieId: {
              merge(existing = { nodes: [] }, incoming) {
                return incoming;
              },
            },
          },
        },
      },
    }),
    uri: GRAPHQL_CONFIG.uri,
    defaultOptions: GRAPHQL_CONFIG.defaultOptions,
    connectToDevTools: environment.isDevelopment,
  });
};

/**
 * Root application component with providers
 * Clean, efficient, and accessible
 */
const App: FC<AppProps> = ({ Component, pageProps }) => {
  // Memoize expensive client and store creation
  const apolloClient = useMemo(() => createApolloClient(), []);
  const store = useMemo(() => createStore({ epicDependencies: { client: apolloClient } }), [apolloClient]);

  return (
    <>
      <Head>
        <title>{environment.appName}</title>
        <meta charSet="UTF-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="description" content="Discover amazing movies and share your thoughts with CoolMovies" />
        <meta name="theme-color" content="#6B46C1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <ErrorBoundary
          onError={(error, errorInfo) => {
            // In production, you would send this to an error tracking service
            if (environment.isDevelopment) {
              console.error('Application Error:', error, errorInfo);
            }
          }}
        >
          <ReduxProvider store={store}>
            <ApolloProvider client={apolloClient}>
              <Component {...pageProps} />
            </ApolloProvider>
          </ReduxProvider>
        </ErrorBoundary>
      </ThemeProvider>
    </>
  );
};

export default App;
