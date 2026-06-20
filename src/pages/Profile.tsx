import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import {
  Box,
  Container,
  Typography,
  Paper,
  TextField,
  Button,
  Avatar,
  Divider,
  Alert,
  Collapse
} from '@mui/material';
import { User, Mail, Phone, MapPin, Edit3, Key } from 'lucide-react';

export const Profile: React.FC = () => {
  const { user, orders, updateProfileData, forgotPassword } = useShop();

  const [name, setName] = useState<string>(user?.displayName || '');
  const [phone, setPhone] = useState<string>(user?.phoneNumber || '');
  const [address, setAddress] = useState<string>(user?.address || '');

  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [successMsg, setSuccessMsg] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');

  // Math metrics
  const myOrdersCount = orders.filter((o) => o.userId === user?.uid).length;

  const handleProfileSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg('');
    setErrorMsg('');

    if (!name.trim()) {
      setErrorMsg('Recipient name cannot be empty.');
      return;
    }

    try {
      await updateProfileData(name, phone, address);
      setSuccessMsg('Profile credentials updated successfully.');
      setIsEditing(false);
      setTimeout(() => setSuccessMsg(''), 4000);
    } catch (err: any) {
      setErrorMsg(err.message || 'Error saving user profile.');
    }
  };

  const handlePasswordResetRequest = async () => {
    if (!user?.email) return;
    setSuccessMsg('');
    setErrorMsg('');

    try {
      await forgotPassword(user.email);
      setSuccessMsg(`A secure password reset hyperlink was sent to ${user.email}.`);
      setTimeout(() => setSuccessMsg(''), 6000);
    } catch (err: any) {
      setErrorMsg(err.message || 'Error trigger reset link.');
    }
  };

  if (!user) {
    return (
      <Container id="profile_not_logged" maxWidth="sm" sx={{ py: 12, textAlign: 'center' }}>
        <Typography variant="h5" sx={{ fontWeight: 'bold' }}>Access Restricted</Typography>
        <Typography color="text.secondary" sx={{ mt: 1 }}>Please log in to configure user profiles.</Typography>
      </Container>
    );
  }

  return (
    <Container id="user_profile_view" maxWidth="lg" sx={{ py: 8 }}>
      <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 900, letterSpacing: '-1.5px' }}>
        Your Account settings
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 6 }}>
        Monitor statistics, update credentials, and check authentication roles.
      </Typography>

      {/* Main Grid Wrapper with Box Grid */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '300px 1fr' },
          gap: 4
        }}
      >
        {/* Detail Panel on Left */}
        <Box id="profile_meta_col">
          <Paper sx={{ p: 4, textAlign: 'center', borderRadius: 4, border: '1px solid #e2e8f0', boxShadow: 'none' }}>
            <Avatar
              id="profile_avatar"
              src={user.photoURL || ''}
              alt={user.displayName}
              sx={{ width: 100, height: 100, mx: 'auto', mb: 2, bgcolor: 'primary.main', fontSize: '2.5rem', fontWeight: 'bold' }}
            >
              {user.displayName.substring(0, 1).toUpperCase()}
            </Avatar>

            <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
              {user.displayName}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              {user.email}
            </Typography>

            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, mb: 4 }}>
              <Button
                id="profile_role_indicator"
                size="small"
                variant="outlined"
                color={user.role === 'admin' ? 'error' : 'secondary'}
                sx={{ textTransform: 'uppercase', fontSize: '0.65rem', fontWeight: 'bold', borderRadius: 4 }}
              >
                Role: {user.role}
              </Button>
            </Box>

            <Divider sx={{ my: 3 }} />

            {/* Quick Metrics */}
            <Box sx={{ p: 2, bgcolor: '#f8fafc', borderRadius: 3, border: '1px solid #f1f5f9', textAlign: 'center' }}>
              <Typography variant="h4" color="primary.main" sx={{ fontWeight: 950 }}>
                {myOrdersCount}
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 'bold', textTransform: 'uppercase' }}>
                Orders Placed Successfully
              </Typography>
            </Box>
          </Paper>
        </Box>

        {/* Dynamic Editing Panel on Right */}
        <Box id="profile_forms_col">
          <Paper sx={{ p: 4, borderRadius: 4, border: '1px solid #e2e8f0', boxShadow: 'none' }}>
            {/* Status indicators */}
            <Collapse in={!!successMsg}>
              <Alert severity="success" sx={{ mb: 3, borderRadius: 2 }}>
                {successMsg}
              </Alert>
            </Collapse>
            <Collapse in={!!errorMsg}>
              <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
                {errorMsg}
              </Alert>
            </Collapse>

            {/* Toggle Editable forms headers */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                Account Details
              </Typography>
              {!isEditing && (
                <Button
                  id="profile_edit_toggle_btn"
                  variant="outlined"
                  startIcon={<Edit3 size={16} />}
                  onClick={() => setIsEditing(true)}
                  sx={{ textTransform: 'none', borderRadius: 2 }}
                >
                  Edit Profile
                </Button>
              )}
            </Box>

            {isEditing ? (
              <Box component="form" onSubmit={handleProfileSave}>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                  <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 3 }}>
                    <TextField
                      id="profile_form_name"
                      label="Your Display Name"
                      variant="outlined"
                      fullWidth
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                    <TextField
                      id="profile_form_phone"
                      label="Contact Phone Number"
                      variant="outlined"
                      fullWidth
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </Box>
                  <TextField
                    id="profile_form_address"
                    label="Default Shipping Street Address"
                    variant="outlined"
                    fullWidth
                    multiline
                    rows={3}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                  />
                  <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end', mt: 2 }}>
                    <Button id="profile_form_cancel" variant="outlined" color="inherit" onClick={() => setIsEditing(false)} sx={{ borderRadius: 2, textTransform: 'none' }}>
                      Cancel
                    </Button>
                    <Button id="profile_form_save" type="submit" variant="contained" sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 'bold' }}>
                      Save Changes
                    </Button>
                  </Box>
                </Box>
              </Box>
            ) : (
              /* Non-editing static view mode */
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3.5 }}>
                <Box id="profile_view_name" sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                  <User size={20} className="text-gray-400" />
                  <Box>
                    <Typography variant="caption" color="text.secondary">NAME</Typography>
                    <Typography id="p_disp_name" variant="body1" sx={{ fontWeight: 'bold' }}>{user.displayName}</Typography>
                  </Box>
                </Box>

                <Box id="profile_view_email" sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                  <Mail size={20} className="text-gray-400" />
                  <Box>
                    <Typography variant="caption" color="text.secondary">EMAIL ADDRESS</Typography>
                    <Typography variant="body1" sx={{ fontWeight: 'bold' }}>{user.email}</Typography>
                  </Box>
                </Box>

                <Box id="profile_view_phone" sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                  <Phone size={20} className="text-gray-400" />
                  <Box>
                    <Typography variant="caption" color="text.secondary">PHONE NUMBER</Typography>
                    <Typography id="p_disp_phone" variant="body1" sx={{ fontWeight: 'bold' }}>
                      {user.phoneNumber || <span className="text-xs text-gray-400 font-normal italic">None registered</span>}
                    </Typography>
                  </Box>
                </Box>

                <Box id="profile_view_address" sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                  <MapPin size={20} className="text-gray-400" />
                  <Box>
                    <Typography variant="caption" color="text.secondary">DEFAULT SHIPPING STREET ADDRESS</Typography>
                    <Typography id="p_disp_address" variant="body1" sx={{ fontWeight: 'bold', lineHeight: 1.5 }}>
                      {user.address || <span className="text-xs text-gray-400 font-normal italic">No shipping default specified yet</span>}
                    </Typography>
                  </Box>
                </Box>

                <Divider sx={{ my: 1 }} />

                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
                  <Box>
                    <Typography variant="subtitle2" sx={{ display: 'flex', gap: 0.5, alignItems: 'center', fontWeight: 'bold' }}>
                      <Key size={16} />
                      <span>Security & Password Key</span>
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Need to update credentials? Request a password change hyperlink right away.
                    </Typography>
                  </Box>
                  <Button
                    id="profile_req_pass_btn"
                    variant="outlined"
                    color="primary"
                    size="small"
                    onClick={handlePasswordResetRequest}
                    sx={{ textTransform: 'none', fontWeight: 'bold', borderRadius: 2 }}
                  >
                    Send Password Link
                  </Button>
                </Box>
              </Box>
            )}
          </Paper>
        </Box>
      </Box>
    </Container>
  );
};
