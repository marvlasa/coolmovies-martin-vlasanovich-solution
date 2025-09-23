import { createTheme } from '@mui/material/styles';

// Custom theme that replaces the default MUI blue
export const theme = createTheme({
  palette: {
    primary: {
      main: '#6B46C1', // Purple color instead of blue
      light: '#8B5CF6',
      dark: '#553C9A',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#F59E0B', // Amber accent color
      light: '#FBBF24',
      dark: '#D97706',
      contrastText: '#ffffff',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 700,
    },
    h2: {
      fontWeight: 600,
    },
    h3: {
      fontWeight: 600,
    },
    h4: {
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 500,
        },
      },
    },
  },
});
