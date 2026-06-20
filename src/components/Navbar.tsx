import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { isFirebaseConfigured } from '../firebase';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Badge,
  Button,
  InputBase,
  Menu,
  MenuItem,
  Box,
  Tooltip,
  Alert
} from '@mui/material';
import {
  Search,
  ShoppingCart,
  User,
  LogOut,
  LayoutDashboard,
  Boxes,
  ClipboardList,
  UserCheck,
  Zap,
  HelpCircle,
  Database
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { user, cart, logout, searchQuery, setSearchQuery, getCartItemsCount } = useShop();
  const navigate = useNavigate();
  const location = useLocation();

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [searchInput, setSearchInput] = useState(searchQuery);

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogoutClick = async () => {
    handleMenuClose();
    await logout();
    navigate('/');
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(searchInput);
    if (location.pathname !== '/products') {
      navigate('/products');
    }
  };

  const handleClearSearch = () => {
    setSearchInput('');
    setSearchQuery('');
  };

  return (
    <AppBar id="navbar_navbar" position="sticky" sx={{ bgcolor: 'white', color: 'text.primary', borderSecondary: '1px solid #eaeaea', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
      {/* Dynamic Firebase status tip */}
      {!isFirebaseConfigured && (
        <Alert id="firebase_offline_banner" severity="info" variant="filled" sx={{ borderRadius: 0, py: 0.5, px: 2, fontSize: '0.8rem', display: 'flex', justifyContent: 'center', bgcolor: '#1e293b' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Database size={14} />
            <span>Running in Preview Demo Mode (Local Persistence). You can test all features—including Admin Panel & checkout!</span>
          </Box>
        </Alert>
      )}

      <Toolbar id="navbar_toolbar" sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, py: 1 }}>
        {/* Brand Logo */}
        <Typography
          id="navbar_logo"
          variant="h6"
          component={Link}
          to="/"
          sx={{
            fontWeight: 800,
            textDecoration: 'none',
            color: 'primary.main',
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            letterSpacing: '-0.5px'
          }}
        >
          <Zap size={22} className="text-blue-600 fill-current" />
          <span>eShop Pro</span>
        </Typography>

        {/* Categories Link & General Lists */}
        <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 1 }}>
          <Button id="nav_btn_home" component={Link} to="/" sx={{ color: 'text.secondary', fontWeight: 500 }}>
            Home
          </Button>
          <Button id="nav_btn_shop" component={Link} to="/products" sx={{ color: 'text.secondary', fontWeight: 500 }}>
            Catalog
          </Button>
        </Box>

        {/* Search Engine Header Bar */}
        <Box
          id="navbar_search_form"
          component="form"
          onSubmit={handleSearchSubmit}
          sx={{
            display: 'flex',
            alignItems: 'center',
            bgcolor: '#f1f5f9',
            px: 2,
            py: 0.75,
            borderRadius: '99px',
            flexGrow: 0.8,
            maxWidth: '500px',
            border: '1px solid #e2e8f0',
            transition: 'border-color 0.2s',
            '&:focus-within': {
              borderColor: 'primary.main',
              bgcolor: 'white'
            }
          }}
        >
          <Search size={18} className="text-gray-400 mr-2" />
          <InputBase
            id="navbar_search_input"
            placeholder="Search premium goods..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            sx={{ width: '100%', fontSize: '0.9rem' }}
          />
          {searchInput && (
            <IconButton id="clear_search_btn" onClick={handleClearSearch} size="small" sx={{ p: 0.2 }}>
              <Typography variant="caption" sx={{ fontSize: '0.65rem', color: 'text.secondary', cursor: 'pointer' }}>✕</Typography>
            </IconButton>
          )}
        </Box>

        {/* Action controls */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {/* Shopping Cart Trigger */}
          <IconButton id="nav_cart_badge_btn" component={Link} to="/cart" color="inherit">
            <Badge id="nav_cart_badge" badgeContent={getCartItemsCount()} color="primary" sx={{ '& .MuiBadge-badge': { fontWeight: 'bold' } }}>
              <ShoppingCart size={22} />
            </Badge>
          </IconButton>

          {/* User Status Options */}
          {user ? (
            <>
              <Tooltip title="User Account Menu">
                <Button
                  id="nav_user_menu_trigger"
                  onClick={handleMenuOpen}
                  startIcon={<User size={18} />}
                  sx={{
                    textTransform: 'none',
                    fontWeight: 600,
                    color: 'text.primary',
                    bgcolor: '#f8fafc',
                    '&:hover': { bgcolor: '#f1f5f9' },
                    borderRadius: '20px',
                    px: 1.5
                  }}
                >
                  <Typography variant="body2" sx={{ display: { xs: 'none', sm: 'inline' } }}>
                    {user.displayName}
                  </Typography>
                </Button>
              </Tooltip>

              <Menu
                id="user_navigation_menu"
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
                transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                slotProps={{
                  paper: {
                    sx: {
                      mt: 1.5,
                      boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                      borderRadius: 2,
                      minWidth: '220px',
                      '& .MuiMenuItem-root': {
                        py: 1.25,
                        px: 2,
                        fontSize: '0.9rem',
                        display: 'flex',
                        gap: 1.5
                      }
                    }
                  }
                }}
              >
                {/* User Info Header in Menu */}
                <Box sx={{ py: 1.5, px: 2, borderBottom: '1px solid #f1f5f9' }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                    {user.displayName}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" noWrap>
                    {user.email}
                  </Typography>
                  <Badge
                    id="user_role_label"
                    color={user.role === 'admin' ? 'error' : 'secondary'}
                    badgeContent={user.role.toUpperCase()}
                    sx={{
                      transform: 'scale(0.8) translate(28px, 10px)',
                      '& .MuiBadge-badge': { fontSize: '0.65rem', fontWeight: 'bold' }
                    }}
                  />
                </Box>

                <MenuItem id="menu_nav_profile" onClick={handleMenuClose} component={Link} to="/profile">
                  <UserCheck size={18} className="text-gray-500" />
                  <span>My Profile</span>
                </MenuItem>

                <MenuItem id="menu_nav_orders" onClick={handleMenuClose} component={Link} to="/orders">
                  <ClipboardList size={18} className="text-gray-500" />
                  <span>Order History</span>
                </MenuItem>

                {user.role === 'admin' && (
                  <MenuItem id="menu_nav_admin" onClick={handleMenuClose} component={Link} to="/admin" sx={{ color: 'error.main', fontWeight: 600 }}>
                    <LayoutDashboard size={18} className="text-red-500" />
                    <span>Admin Dashboard</span>
                  </MenuItem>
                )}

                <MenuItem id="menu_nav_logout" onClick={handleLogoutClick} sx={{ borderTop: '1px solid #f1f5f9' }}>
                  <LogOut size={18} className="text-gray-500" />
                  <span>Log Out</span>
                </MenuItem>
              </Menu>
            </>
          ) : (
            <Button
              id="nav_btn_login"
              variant="contained"
              component={Link}
              to="/login"
              startIcon={<User size={16} />}
              sx={{
                borderRadius: '99px',
                fontWeight: 600,
                textTransform: 'none',
                boxShadow: 'none',
                '&:hover': { boxShadow: 'none' }
              }}
            >
              Log In
            </Button>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};
