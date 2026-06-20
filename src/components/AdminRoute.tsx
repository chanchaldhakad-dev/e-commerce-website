import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { Box, CircularProgress, Typography, Button, Container } from '@mui/material';
import { ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';

export const AdminRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading } = useShop();
  const location = useLocation();

  if (loading) {
    return (
      <Box id="loading_screen_admin" sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <CircularProgress id="loading_spinner_admin" />
      </Box>
    );
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (user.role !== 'admin') {
    return (
      <Container id="admin_access_denied_err" maxWidth="sm" sx={{ py: 8, textAlign: 'center' }}>
        <ShieldAlert id="shield_alert_icon" size={64} color="#d32f2f" style={{ margin: '0 auto 16px' }} />
        <Typography id="denied_title" variant="h4" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>
          Access Denied
        </Typography>
        <Typography id="denied_description" color="text.secondary" sx={{ mb: 4 }}>
          This page requires senior administrative credentials. Return to safety or switch accounts to continue.
        </Typography>
        <Button id="denied_home_btn" variant="contained" color="primary" component={Link} to="/">
          Go to Home Screen
        </Button>
      </Container>
    );
  }

  return <>{children}</>;
};
