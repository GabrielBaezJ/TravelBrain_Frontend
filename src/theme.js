import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#667eea',
      light: '#8c9eff',
      dark: '#4a5bb8',
      contrastText: '#fff',
    },
    secondary: {
      main: '#764ba2',
      light: '#a475d3',
      dark: '#4f2573',
      contrastText: '#fff',
    },
    background: {
      default: '#f5f7fa',
      paper: '#ffffff',
    },
    success: {
      main: '#4caf50',
    },
    error: {
      main: '#f44336',
    },
    warning: {
      main: '#ff9800',
    },
    info: {
      main: '#2196f3',
    },
  },
  typography: {
    fontFamily: '"Poppins", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 700,
      fontSize: '3rem',
    },
    h2: {
      fontWeight: 600,
      fontSize: '2.5rem',
    },
    h3: {
      fontWeight: 600,
      fontSize: '2rem',
    },
    h4: {
      fontWeight: 600,
      fontSize: '1.5rem',
    },
    h5: {
      fontWeight: 500,
      fontSize: '1.25rem',
    },
    h6: {
      fontWeight: 500,
      fontSize: '1rem',
    },
    button: {
      textTransform: 'none',
      fontWeight: 500,
    },
  },
  shape: {
    borderRadius: 12,
  },
  shadows: [
    'none',
    '0px 2px 4px rgba(0,0,0,0.05)',
    '0px 4px 8px rgba(0,0,0,0.1)',
    '0px 8px 16px rgba(0,0,0,0.1)',
    '0px 12px 24px rgba(0,0,0,0.15)',
    '0px 16px 32px rgba(0,0,0,0.15)',
    '0px 20px 40px rgba(0,0,0,0.2)',
    '0px 24px 48px rgba(0,0,0,0.2)',
    '0px 28px 56px rgba(0,0,0,0.25)',
    '0px 32px 64px rgba(0,0,0,0.25)',
    '0px 36px 72px rgba(0,0,0,0.3)',
    '0px 40px 80px rgba(0,0,0,0.3)',
    '0px 44px 88px rgba(0,0,0,0.35)',
    '0px 48px 96px rgba(0,0,0,0.35)',
    '0px 52px 104px rgba(0,0,0,0.4)',
    '0px 56px 112px rgba(0,0,0,0.4)',
    '0px 60px 120px rgba(0,0,0,0.45)',
    '0px 64px 128px rgba(0,0,0,0.45)',
    '0px 68px 136px rgba(0,0,0,0.5)',
    '0px 72px 144px rgba(0,0,0,0.5)',
    '0px 76px 152px rgba(0,0,0,0.55)',
    '0px 80px 160px rgba(0,0,0,0.55)',
    '0px 84px 168px rgba(0,0,0,0.6)',
    '0px 88px 176px rgba(0,0,0,0.6)',
    '0px 92px 184px rgba(0,0,0,0.65)',
  ],
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '10px 24px',
          fontSize: '1rem',
        },
        contained: {
          boxShadow: '0px 4px 12px rgba(102, 126, 234, 0.4)',
          '&:hover': {
            boxShadow: '0px 6px 16px rgba(102, 126, 234, 0.6)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.08)',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 8,
          },
        },
      },
    },
  },
});

export default theme;
