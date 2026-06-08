import { createTheme } from '@mui/material/styles';
import { colors, fonts, radii, shadows } from './palette';

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: colors.brand.primary,
      dark: colors.brand.deep,
      light: colors.brand.muted,
      contrastText: '#ffffff',
    },
    secondary: {
      main: colors.brand.soft,
      contrastText: colors.brand.primary,
    },
    error: {
      main: colors.status.error,
    },
    success: {
      main: colors.status.success,
    },
    background: {
      default: colors.neutral.canvas,
      paper: colors.neutral.surface,
    },
    text: {
      primary: colors.neutral.heading,
      secondary: colors.neutral.muted,
    },
    divider: colors.neutral.border,
  },
  typography: {
    fontFamily: fonts.body,
    h4: {
      fontFamily: fonts.display,
      fontWeight: 700,
      letterSpacing: '-0.02em',
      color: colors.neutral.heading,
    },
    h5: {
      fontFamily: fonts.display,
      fontWeight: 600,
      color: colors.neutral.heading,
    },
    h6: {
      fontFamily: fonts.display,
      fontWeight: 600,
    },
    subtitle1: {
      fontFamily: fonts.display,
      fontWeight: 600,
    },
    body1: {
      color: colors.neutral.body,
    },
    body2: {
      color: colors.neutral.muted,
    },
    button: {
      fontFamily: fonts.display,
      textTransform: 'none',
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: radii.lg,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: colors.neutral.canvas,
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: 'rgba(255, 255, 255, 0.72)',
          backdropFilter: 'blur(12px)',
          backgroundImage: 'none',
          boxShadow: 'none',
          borderBottom: `1px solid rgba(229, 229, 234, 0.9)`,
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: radii.sm,
          padding: '10px 20px',
          boxShadow: 'none',
          '&:hover': {
            boxShadow: shadows.brandHover,
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: radii.lg,
          boxShadow: shadows.card,
          border: `1px solid ${colors.neutral.border}`,
          backgroundColor: colors.neutral.surface,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
        rounded: {
          borderRadius: radii.lg,
          boxShadow: shadows.panel,
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: radii.md,
            fontFamily: fonts.display,
            backgroundColor: colors.neutral.surface,
            '& fieldset': {
              borderColor: colors.neutral.border,
            },
            '&:hover fieldset': {
              borderColor: colors.neutral.borderStrong,
            },
            '&.Mui-focused fieldset': {
              borderColor: colors.brand.primary,
            },
          },
          '& .MuiInputLabel-root': {
            fontFamily: fonts.display,
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontFamily: fonts.display,
          fontWeight: 600,
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        head: {
          fontFamily: fonts.data,
          fontSize: '0.6875rem',
          fontWeight: 600,
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          color: colors.neutral.muted,
          borderBottom: `1px solid ${colors.neutral.border}`,
          padding: '18px 20px',
        },
        body: {
          fontFamily: fonts.data,
          fontSize: '0.875rem',
          color: colors.neutral.body,
          padding: '18px 20px',
          borderBottom: `1px solid ${colors.neutral.border}`,
        },
      },
    },
    MuiTableRow: {
      styleOverrides: {
        root: {
          '&:last-child td': {
            borderBottom: 0,
          },
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          borderRadius: radii.md,
          color: colors.neutral.body,
          '&:hover': {
            backgroundColor: colors.neutral.canvas,
          },
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: radii.xl,
          boxShadow: shadows.panel,
          border: `1px solid ${colors.neutral.border}`,
        },
      },
    },
    MuiBreadcrumbs: {
      styleOverrides: {
        root: {
          fontFamily: fonts.display,
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: radii.md,
        },
      },
    },
  },
});
