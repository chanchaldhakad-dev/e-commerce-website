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
  Alert,
  Collapse,
  InputAdornment
} from '@mui/material';
import { User, Mail, Lock, Key, ShieldPlus } from 'lucide-react';

export const Register: React.FC = () => {
  const { register } = useShop();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Query redirect route if any
  const redirectRoute = searchParams.get('redirect') || '';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    // Field parameter checks
    if (!name.trim() || !email.trim() || !password.trim()) {
      setErrorMsg('Please fill in all of the account details required fields.');
      return;
    }

    if (password.length < 6) {
      setErrorMsg('Password must be a minimum of 6 characters in length.');
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg('Confirm passwords do not match. Check spelling.');
      return;
    }

    setLoading(true);
    try {
      await register(email, password, name);
      setSuccessMsg('Profile created successfully! Initializing sandbox account...');
      
      setTimeout(() => {
        navigate(redirectRoute ? `/${redirectRoute}` : '/');
      }, 1500);
    } catch (err: any) {
      setErrorMsg(err.message || 'Error occurred registering credentials. Try another email address.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container id="register_screen_view" maxWidth="sm" sx={{ py: 12 }}>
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
          Create Account
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
          Register an online eShop Pro profile to manage checkouts and track status.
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

        {/* Register form */}
        <Box component="form" onSubmit={handleFormSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
          <TextField
            id="register_name"
            label="Your Full Name"
            type="text"
            required
            fullWidth
            value={name}
            onChange={(e) => setName(e.target.value)}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <User size={18} className="text-gray-400" />
                  </InputAdornment>
                )
              }
            }}
          />

          <TextField
            id="register_email"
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
                    <Mail size={18} className="text-gray-400" />
                  </InputAdornment>
                )
              }
            }}
          />

          <TextField
            id="register_password"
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
                    <Lock size={18} className="text-gray-400" />
                  </InputAdornment>
                )
              }
            }}
          />

          <TextField
            id="register_confirm"
            label="Verify Cardholder Password"
            type="password"
            required
            fullWidth
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <Key size={18} className="text-gray-400" />
                  </InputAdornment>
                )
              }
            }}
          />

          <Button
            id="register_submit_btn"
            type="submit"
            variant="contained"
            size="large"
            disabled={loading}
            startIcon={<ShieldPlus size={18} />}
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
            {loading ? 'Creating Account Record...' : 'Complete Register'}
          </Button>
        </Box>

        {/* Toggle back to login */}
        <Typography variant="body2" sx={{ mt: 4, color: 'text.secondary' }}>
          Already registered for an account?{' '}
          <Link
            id="register_to_login_toggle"
            to={redirectRoute ? `/login?redirect=${redirectRoute}` : '/login'}
            style={{ fontWeight: 'bold', textDecoration: 'none', color: '#2563eb' }}
          >
            Sign In Here
          </Link>
        </Typography>
      </Paper>
    </Container>
  );
};
