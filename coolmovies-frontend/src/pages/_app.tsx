import '../styles/globals.css';
import type { AppProps } from 'next/app';
import Head from 'next/head';
import { ApolloClient, ApolloProvider, InMemoryCache } from '@apollo/client';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Provider } from 'react-redux';
import { theme } from '../theme';
import { GRAPHQL_CONFIG } from '../config/graphql';
import { store } from '../store';

const apolloClient = new ApolloClient({
  cache: new InMemoryCache({
    typePolicies: {
      Movie: {
        fields: {
          movieReviewsByMovieId: {
            merge(_existing = { nodes: [] }, incoming) {
              return incoming;
            },
          },
        },
      },
    },
  }),
  uri: GRAPHQL_CONFIG.uri,
  defaultOptions: GRAPHQL_CONFIG.defaultOptions,
  connectToDevTools: process.env.NODE_ENV === 'development',
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <title>CoolMovies — Premium Reviews</title>
        <meta charSet="UTF-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="theme-color" content="#0a0a0f" />
      </Head>
      <Provider store={store}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <ApolloProvider client={apolloClient}>
            <Component {...pageProps} />
          </ApolloProvider>
        </ThemeProvider>
      </Provider>
    </>
  );
}
