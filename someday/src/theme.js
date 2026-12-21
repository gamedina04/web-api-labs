import { createTheme } from '@mui/material/styles';

// Warm orange scheme for Someday
const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#f57c00',
      light: '#ffb74d',
      dark: '#e65100',
      contrastText: '#ffffff'
    },
    secondary: {
      main: '#ff9800',
      light: '#ffe0b2',
      dark: '#ef6c00',
      contrastText: '#ffffff'
    },
    background: {
      default: '#fff8f1',
      paper: '#ffffff'
    },
    text: {
      primary: '#3e2723',
      secondary: '#6d4c41'
    },
    divider: '#ffe0b2',
    success: { main: '#66bb6a' },
    error: { main: '#e53935' }
  },
  typography: {
    fontFamily: "'Roboto', Inter, system-ui, Avenir, Helvetica, Arial, sans-serif",
    h1: { fontWeight: 600 },
    h2: { fontWeight: 700 },
    button: { fontWeight: 500 }
  },
  shape: { borderRadius: 10 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { textTransform: 'none' }
      }
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0 4px 14px rgba(245, 124, 0, 0.12)',
          border: '1px solid #ffe0b2',
          borderRadius: 12
        }
      }
    },
    MuiCardHeader: {
      styleOverrides: {
        root: {
          backgroundColor: '#ffe0b2',
          color: '#3e2723'
        }
      }
    },
    MuiPaper: {
      defaultProps: { elevation: 0 }
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            '&.Mui-focused fieldset': { borderColor: '#f57c00' }
          }
        }
      }
    }
  }
});

export default theme;