// theme.js
import { createTheme, alpha } from "@mui/material/styles";
import type { Theme } from "@mui/material";

type ThemeMode = 'light' | 'dark';

export const createAppTheme = (mode: ThemeMode): Theme => {
  const isLight = mode === 'light';
  // Usando colores personalizados para light y dark mode, con ajustes para mejorar la legibilidad y el contraste en ambos modos. 
  // Para elementos MUI como botones, tarjetas, inputs y chips, se aplican colores que se adaptan al modo actual, asegurando una experiencia visual coherente y agradable tanto en light como en dark mode.
  return createTheme({
    palette: {
      mode: mode,
      primary: {
        main: isLight ? "#0891b2" : "#06b6d4", // Cyan más claro para dark mode
      },
      secondary: {
        main: isLight ? "#9333ea" : "#a855f7", // Purple más claro para dark mode
      },
      background: {
        default: isLight ? "#f9fafb" : "#0f172a", // Azul muy oscuro
        paper: isLight ? "#ffffff" : "#1e293b", // Gris oscuro
      },
    },
    typography: {
      fontFamily: "Inter, sans-serif",
      h1: {
        fontSize: "3rem",
        fontWeight: 700,
      },
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: "12px",
            textTransform: "none",
            fontWeight: 600,
          },
        },
      },
      MuiCard: {
        defaultProps: {
          variant: 'outlined',
        },
        styleOverrides: {
          root: ({ theme }) => ({
            borderRadius: "20px",
            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
            variants: [
              {
                props: { variant: "outlined" },
                style: {
                  borderColor: alpha(theme.palette.primary.main, 0.2),
                  "&:hover": {
                    borderColor: alpha(theme.palette.primary.main, 0.4)
                  },
                },
              }
            ],
          }),
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: ({ theme }) => ({
            backgroundColor: alpha(theme.palette.primary.main, 0.9)
          }),
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: ({ theme }) => ({
            borderRadius: 12,
            backgroundColor: alpha(theme.palette.primary.main, 0.05),
            // borde base
            '& .MuiOutlinedInput-notchedOutline': {
              borderColor: alpha(theme.palette.primary.main, 0.4),
            },

            // hover
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: alpha(theme.palette.primary.main, 0.4),
            },

            // FOCUS 🔥
            '&.Mui-focused': {
              boxShadow: `0 0 0 4px ${alpha(
                theme.palette.primary.main,
                0.45
              )}`,
            },

            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: theme.palette.primary.main,
              borderWidth: 1,
            },
          }),
          input: {
            // Adjust vertical and horizontal padding here
            // This will now control the height of the input
            padding: '9px 14px',
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: ({ theme }) => ({
            backgroundColor: alpha(theme.palette.primary.main, 0.1),
            fontWeight: 500,
            fontSize: '0.75rem',
            borderRadius: '8px',
          }),
        },
      },
      // Personaliza el estilo de los labels de los inputs y sobreescribe estilos base por ser de MUI
      MuiInputLabel: {
        styleOverrides: {
          root: ({ theme }) => ({
            fontWeight: 'var(--font-weight-medium)',
            fontSize: 'var(--text-base)',
            color: theme.palette.mode === 'dark'
              ? alpha(theme.palette.common.white, 0.7)
              : alpha("#000", 0.8),
            lineHeight: 1.5,
          }),
        },
      },
    },
  });
};

// Default export for backwards compatibility
export default createAppTheme('light');
