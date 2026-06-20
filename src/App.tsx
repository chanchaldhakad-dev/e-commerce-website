import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme, CssBaseline, Box } from '@mui/material';

// State Provider
import { ShopProvider } from './context/ShopContext';

// Components
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ProtectedRoute } from './components/ProtectedRoute';
import { AdminRoute } from './components/AdminRoute';

// Pages
import { Home } from './pages/Home';
import { ProductListing } from './pages/ProductListing';
import { ProductDetails } from './pages/ProductDetails';
import { Cart } from './pages/Cart';
import { Checkout } from './pages/Checkout';
import { OrderHistory } from './pages/OrderHistory';
import { Profile } from './pages/Profile';
import { AdminDashboard } from './pages/AdminDashboard';
import { Login } from './pages/Login';
import { Register } from './pages/Register';

// Brand Custom Material UI Theme Config
const theme = createTheme({
  palette: {
    primary: {
      main: '#2563eb', // Vibrant Royal Blue
      light: '#eff6ff', // Extremely soft blue highlights for filters
      dark: '#1d4ed8'
    },
    secondary: {
      main: '#0f172a', // Deep corporate Slate-Dark
      light: '#334155'
    },
    background: {
      default: '#ffffff', // Clean white stage fields
      paper: '#ffffff'
    },
    text: {
      primary: '#0f172a', // Clean readable charcoal body colors
      secondary: '#475569'
    }
  },
  typography: {
    fontFamily: '"Inter", "Helvetica", "Arial", sans-serif',
    h1: {
      fontFamily: '"Inter", sans-serif',
      fontWeight: 900
    },
    h2: {
      fontFamily: '"Inter", sans-serif',
      fontWeight: 800
    },
    h3: {
      fontFamily: '"Inter", sans-serif',
      fontWeight: 800
    },
    h4: {
      fontFamily: '"Inter", sans-serif',
      fontWeight: 700
    },
    button: {
      textTransform: 'none',
      fontWeight: 600
    }
  },
  shape: {
    borderRadius: 12
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          boxShadow: 'none',
          '&:hover': {
            boxShadow: 'none'
          }
        }
      }
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: 'none'
        }
      }
    }
  }
});

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <ShopProvider>
        <Router>
          <Box
            id="app_layout_container"
            sx={{
              display: 'flex',
              flexDirection: 'column',
              minHeight: '100vh',
              bgcolor: '#ffffff'
            }}
          >
            {/* Navigation Header */}
            <Navbar />

            {/* Dynamic Pages Area Gated and Non-Gated */}
            <Box id="pages_stage" sx={{ flexGrow: 1, minHeight: '600px' }}>
              <Routes>
                {/* Public General Routes */}
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<ProductListing />} />
                <Route path="/product/:id" element={<ProductDetails />} />
                <Route path="/cart" element={<Cart />} />

                {/* Authentication Routes */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Customer Gated Secure Routes */}
                <Route
                  path="/checkout"
                  element={
                    <ProtectedRoute>
                      <Checkout />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/orders"
                  element={
                    <ProtectedRoute>
                      <OrderHistory />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/profile"
                  element={
                    <ProtectedRoute>
                      <Profile />
                    </ProtectedRoute>
                  }
                />

                {/* Senior Admin Gated Dashboard Route */}
                <Route
                  path="/admin"
                  element={
                    <AdminRoute>
                      <AdminDashboard />
                    </AdminRoute>
                  }
                />

                {/* Catch All Bad Paths Back to Home */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Box>

            {/* Brand Footer */}
            <Footer />
          </Box>
        </Router>
      </ShopProvider>
    </ThemeProvider>
  );
}
