import { createTheme, alpha } from '@mui/material/styles';

// Design tokens — centralized palette and shape constants
const tokens = {
  violet: {
    50:  '#f5f3ff',
    400: '#a78bfa',
    500: '#8b5cf6',
    600: '#7c3aed',
    700: '#6d28d9',
  },
  amber: {
    400: '#fbbf24',
    500: '#f59e0b',
  },
  neutral: {
    900:  '#0a0a0f',   // page background
    850:  '#111118',   // card background
    800:  '#18181f',   // slightly lighter surface
    700:  '#23232e',   // input / review card background
    500:  '#5c5c72',   // muted border
    400:  '#8888a0',   // secondary text
    200:  '#c4c4d4',   // body text
    100:  '#e8e8f0',   // near-white text
  },
  hairline: {
    soft:   'rgba(255,255,255,0.04)',
    medium: 'rgba(255,255,255,0.08)',
    bright: 'rgba(139,92,246,0.35)',  // violet glow on hover
  },
} as const;

export const theme = createTheme({
  palette: {
    mode: 'dark',
    background: {
      default: tokens.neutral[900],
      paper:   tokens.neutral[850],
    },
    primary: {
      main:         tokens.violet[500],
      light:        tokens.violet[400],
      dark:         tokens.violet[700],
      contrastText: '#ffffff',
    },
    secondary: {
      main:         tokens.amber[500],
      light:        tokens.amber[400],
      dark:         '#d97706',
      contrastText: '#0a0a0f',
    },
    text: {
      primary:   tokens.neutral[100],
      secondary: tokens.neutral[400],
      disabled:  tokens.neutral[500],
    },
    divider: tokens.hairline.medium,
    error: {
      main: '#f87171',
    },
  },

  typography: {
    fontFamily: '"Inter", "Helvetica Neue", "Arial", sans-serif',
    h1: {
      fontFamily: '"Playfair Display", Georgia, serif',
      fontWeight: 700,
      letterSpacing: '-0.02em',
      color: tokens.neutral[100],
    },
    h2: {
      fontFamily: '"Playfair Display", Georgia, serif',
      fontWeight: 700,
      letterSpacing: '-0.01em',
      color: tokens.neutral[100],
    },
    h3: {
      fontFamily: '"Playfair Display", Georgia, serif',
      fontWeight: 600,
      letterSpacing: '-0.01em',
      color: tokens.neutral[100],
    },
    h4: {
      fontFamily: '"Playfair Display", Georgia, serif',
      fontWeight: 600,
      color: tokens.neutral[100],
    },
    h5: {
      fontWeight: 600,
      color: tokens.neutral[100],
    },
    h6: {
      fontWeight: 600,
      color: tokens.neutral[100],
    },
    subtitle1: {
      color: tokens.neutral[200],
    },
    subtitle2: {
      letterSpacing: '0.06em',
      textTransform: 'uppercase' as const,
      fontSize: '0.7rem',
      color: tokens.neutral[400],
    },
    body1: {
      color: tokens.neutral[200],
      lineHeight: 1.7,
    },
    body2: {
      color: tokens.neutral[400],
      lineHeight: 1.6,
    },
    caption: {
      color: tokens.neutral[500],
      letterSpacing: '0.04em',
    },
    overline: {
      letterSpacing: '0.2em',
      fontSize: '0.65rem',
      color: tokens.violet[400],
      textTransform: 'uppercase' as const,
    },
  },

  shape: {
    borderRadius: 16,
  },

  components: {
    // ── Global reset & font injection ──────────────────────────────────
    MuiCssBaseline: {
      styleOverrides: `
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Inter:wght@400;500;600&display=swap');
        html, body {
          background-color: ${tokens.neutral[900]};
          color: ${tokens.neutral[100]};
          scroll-behavior: smooth;
        }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: ${tokens.neutral[900]}; }
        ::-webkit-scrollbar-thumb { background: ${tokens.neutral[700]}; border-radius: 3px; }
      `,
    },

    // ── Card ────────────────────────────────────────────────────────────
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: tokens.neutral[850],
          border: `1px solid ${tokens.hairline.medium}`,
          borderRadius: 16,
          boxShadow: '0 4px 24px rgba(0,0,0,0.4)',
          transition: 'border-color 200ms ease, box-shadow 200ms ease, transform 200ms ease',
          '&:hover': {
            borderColor: tokens.hairline.bright,
            boxShadow: `0 8px 40px rgba(139,92,246,0.12), 0 2px 8px rgba(0,0,0,0.4)`,
            transform: 'translateY(-2px)',
          },
        },
      },
    },

    MuiCardContent: {
      styleOverrides: {
        root: {
          padding: '20px',
          '&:last-child': { paddingBottom: '20px' },
        },
      },
    },

    // ── Button ──────────────────────────────────────────────────────────
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          borderRadius: 999,
          letterSpacing: '0.02em',
          transition: 'all 200ms ease',
          fontSize: '0.85rem',
        },
        contained: {
          backgroundColor: tokens.violet[500],
          color: '#fff',
          boxShadow: 'none',
          '&:hover': {
            backgroundColor: tokens.violet[400],
            boxShadow: `0 0 20px ${alpha(tokens.violet[500], 0.45)}`,
          },
          '&:disabled': {
            backgroundColor: tokens.neutral[700],
            color: tokens.neutral[500],
          },
        },
        outlined: {
          borderColor: tokens.hairline.medium,
          color: tokens.neutral[200],
          '&:hover': {
            borderColor: tokens.violet[500],
            backgroundColor: alpha(tokens.violet[500], 0.06),
          },
        },
      },
    },

    // ── Dialog ──────────────────────────────────────────────────────────
    MuiDialog: {
      styleOverrides: {
        paper: {
          backgroundColor: tokens.neutral[800],
          border: `1px solid ${tokens.hairline.medium}`,
          borderRadius: 20,
          boxShadow: '0 24px 80px rgba(0,0,0,0.7)',
          backgroundImage: 'none',
        },
      },
    },

    MuiDialogTitle: {
      styleOverrides: {
        root: {
          fontFamily: '"Playfair Display", Georgia, serif',
          fontWeight: 700,
          fontSize: '1.35rem',
          color: tokens.neutral[100],
          padding: '28px 28px 16px',
          borderBottom: `1px solid ${tokens.hairline.soft}`,
        },
      },
    },

    MuiDialogContent: {
      styleOverrides: {
        root: {
          padding: '24px 28px 28px',
        },
      },
    },

    // ── TextField ───────────────────────────────────────────────────────
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            backgroundColor: tokens.neutral[700],
            borderRadius: 12,
            '& fieldset': {
              borderColor: tokens.hairline.medium,
            },
            '&:hover fieldset': {
              borderColor: alpha(tokens.violet[500], 0.4),
            },
            '&.Mui-focused fieldset': {
              borderColor: tokens.violet[500],
              borderWidth: 1,
            },
          },
          '& .MuiInputLabel-root.Mui-focused': {
            color: tokens.violet[400],
          },
          '& .MuiInputBase-input': {
            color: tokens.neutral[100],
          },
          '& .MuiInputLabel-root': {
            color: tokens.neutral[400],
          },
        },
      },
    },

    // ── Rating ──────────────────────────────────────────────────────────
    MuiRating: {
      styleOverrides: {
        iconFilled: {
          color: tokens.amber[400],
        },
        iconHover: {
          color: tokens.amber[400],
        },
        iconEmpty: {
          color: tokens.neutral[700],
          opacity: 0.6,
        },
      },
    },

    // ── Alert ───────────────────────────────────────────────────────────
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: 10,
        },
        standardError: {
          backgroundColor: alpha('#f87171', 0.12),
          color: '#fca5a5',
          border: `1px solid ${alpha('#f87171', 0.2)}`,
        },
      },
    },

    // ── Chip ────────────────────────────────────────────────────────────
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          fontWeight: 500,
          fontSize: '0.72rem',
          letterSpacing: '0.04em',
          height: 26,
        },
      },
    },
  },
});

export default theme;
