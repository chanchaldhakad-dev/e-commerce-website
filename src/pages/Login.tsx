import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import {
  Box,
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Divider,
  Alert,
  Collapse,
  InputAdornment,
  Link as MuiLink
} from '@mui/material';
import { LogIn, Mail, Lock } from 'lucide-react';

export const Login: React.FC = () => {
  const { login, loginWithGoogle } = useShop();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Query redirect route if any
  const redirectRoute = searchParams.get('redirect') || '';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!email.trim() || !password.trim()) {
      setErrorMsg('Please enter both your registered Email and Password.');
      return;
    }

    setLoading(true);
    try {
      await login(email, password);
      setSuccessMsg('Authenticating with Cloud servers... Welcome back!');
      setTimeout(() => {
        navigate(redirectRoute ? `/${redirectRoute}` : '/');
      }, 1000);
    } catch (err: any) {
      setErrorMsg(err.message || 'Invalid email or password combination. Try "admin@eshop.com" and any password for sandbox testing.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleClick = async () => {
    setErrorMsg('');
    setLoading(true);
    try {
      await loginWithGoogle();
      setSuccessMsg('Authenticated with Google secure ID... Welcome!');
      setTimeout(() => {
        navigate(redirectRoute ? `/${redirectRoute}` : '/');
      }, 1000);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed code connection on Google portal authentication.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container id="login_screen_view" maxWidth="sm" sx={{ py: 12 }}>
      <Paper
        sx={{
          p: { xs: 4, sm: 6 },
          borderRadius: 4,
          border: '1px solid #e2e8f0',
          boxShadow: '0 10px 30px rgba(0,0,0,0.03)',
          textAlign: 'center'
        }}
      >
        <Typography
          variant="h4"
          component="h1"
          gutterBottom
          sx={{ fontWeight: 900, letterSpacing: '-1px' }}
        >
          Welcome back
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
          Enter credentials or choose third-party ID providers to access secure panels.
        </Typography>

        {/* Status displays */}
        <Collapse in={!!errorMsg}>
          <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
            {errorMsg}
          </Alert>
        </Collapse>
        <Collapse in={!!successMsg}>
          <Alert severity="success" sx={{ mb: 3, borderRadius: 2 }}>
            {successMsg}
          </Alert>
        </Collapse>

        {/* SandBox credentials helper tip */}
        <Alert id="login_demo_hint" severity="info" sx={{ mb: 3, borderRadius: 2, textAlign: 'left', fontSize: '0.8rem' }}>
          <strong>Sandbox Testing:</strong> Write <strong>admin@eshop.com</strong> and any password to test administrative CRUD updates instantly!
        </Alert>

        {/* Login form */}
        <Box component="form" onSubmit={handleFormSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
          <TextField
            id="login_email"
            label="Email Address"
            type="email"
            required
            fullWidth
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <Mail size={18} className="text-gray-450" />
                  </InputAdornment>
                )
              }
            }}
          />

          <TextField
            id="login_password"
            label="Security Password"
            type="password"
            required
            fullWidth
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <Lock size={18} className="text-gray-455" />
                  </InputAdornment>
                )
              }
            }}
          />

          <Button
            id="login_submit_btn"
            type="submit"
            variant="contained"
            size="large"
            disabled={loading}
            startIcon={<LogIn size={18} />}
            sx={{
              py: 1.5,
              borderRadius: '30px',
              fontWeight: 'bold',
              textTransform: 'none',
              mt: 1,
              boxShadow: 'none',
              '&:hover': { boxShadow: 'none' }
            }}
          >
            {loading ? 'Authenticating...' : 'Sign In Safely'}
          </Button>
        </Box>

        <Divider sx={{ my: 4 }}>
          <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 'bold' }}>OR CONTINUE WITH</Typography>
        </Divider>

        {/* Google sign-in */}
        <Button
          id="login_google_btn"
          variant="outlined"
          color="inherit"
          fullWidth
          size="large"
          onClick={handleGoogleClick}
          sx={{
            py: 1.5,
            borderRadius: '30px',
            textTransform: 'none',
            fontWeight: '600',
            borderColor: '#e2e8f0',
            bgcolor: '#f8fafc',
            '&:hover': { bgcolor: '#f1f5f9', borderColor: '#cbd5e1' },
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 1.5
          }}
        >
          <svg style={{ width: '18px', height: '18px' }} viewBox="0 0 24 24">
            <path
              fill="#EA4335"
              d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-5.113 4.114-3.414 0-6.19-2.776-6.19-6.19 0-3.414 2.776-6.19 6.19-6.19 1.483 0 2.844.526 3.911 1.396l3.053-3.053C19.034 2.651 15.827 1.5 12.24 1.5 6.42 1.5 1.687 6.233 1.687 12.05s4.733 10.55 10.553 10.55c5.385 0 9.773-3.793 9.773-10.55 0-.585-.054-1.16-.145-1.765h-9.628z"
            />
          </svg>
          <span>Continue with Google</span>
        </Button>

        {/* Redirect toggle to registration */}
        <Typography variant="body2" sx={{ mt: 4, color: 'text.secondary' }}>
          Don't have an eShop online profile yet?{' '}
          <MuiLink
            id="login_to_register_toggle"
            component={Link}
            to={redirectRoute ? `/register?redirect=${redirectRoute}` : '/register'}
            sx={{ textDecoration: 'none', color: 'primary.main', fontWeight: 'bold', '&:hover': { textDecoration: 'underline' } }}
          >
            Create Account
          </MuiLink>
        </Typography>
      </Paper>
    </Container>
  );
};
