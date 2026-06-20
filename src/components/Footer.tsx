import React from 'react';
import { Box, Typography, Container, Link as MuiLink } from '@mui/material';
import { Zap, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <Box id="footer_section" sx={{ bgcolor: '#0f172a', color: 'slate.300', pt: 8, pb: 4, mt: 'auto', borderTop: '4px solid', borderColor: 'primary.main' }}>
      <Container maxWidth="lg">
        {/* CSS Display Grid box replacing legacy Grid container */}
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '2fr 1fr 1fr 2fr' }, gap: 4, mb: 6 }}>
          <Box id="footer_col_logo">
            <Typography variant="h6" color="white" sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2, fontWeight: 800 }}>
              <Zap size={22} className="text-blue-400 fill-current" />
              <span>eShop Pro Cloud</span>
            </Typography>
            <Typography variant="body2" sx={{ color: '#94a3b8', lineHeight: 1.7, mb: 2 }}>
              Built with an enterprise architectural blueprint including serverless cloud processing and Stripe financial security. Delivering premium goods worldwide with lightning speeds.
            </Typography>
          </Box>
          
          <Box id="footer_col_links">
            <Typography variant="subtitle2" color="white" sx={{ mb: 2, textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 700 }}>
              Shop Catalog
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              <MuiLink id="f_link_all" component={Link} to="/products" color="inherit" sx={{ textDecoration: 'none', color: '#94a3b8', '&:hover': { color: '#38bdf8' } }}>All Products</MuiLink>
              <MuiLink id="f_link_electro" component={Link} to="/products" color="inherit" sx={{ textDecoration: 'none', color: '#94a3b8', '&:hover': { color: '#38bdf8' } }}>Electronics</MuiLink>
              <MuiLink id="f_link_fashion" component={Link} to="/products" color="inherit" sx={{ textDecoration: 'none', color: '#94a3b8', '&:hover': { color: '#38bdf8' } }}>Fashion Design</MuiLink>
              <MuiLink id="f_link_living" component={Link} to="/products" color="inherit" sx={{ textDecoration: 'none', color: '#94a3b8', '&:hover': { color: '#38bdf8' } }}>Home & Living</MuiLink>
            </Box>
          </Box>

          <Box id="footer_col_comp">
            <Typography variant="subtitle2" color="white" sx={{ mb: 2, textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 700 }}>
              Help & Support
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              <MuiLink id="f_link_terms" href="#" color="inherit" sx={{ textDecoration: 'none', color: '#94a3b8', '&:hover': { color: '#38bdf8' } }}>Terms of Service</MuiLink>
              <MuiLink id="f_link_privacy" href="#" color="inherit" sx={{ textDecoration: 'none', color: '#94a3b8', '&:hover': { color: '#38bdf8' } }}>Privacy Shield</MuiLink>
              <MuiLink id="f_link_guide" href="#" color="inherit" sx={{ textDecoration: 'none', color: '#94a3b8', '&:hover': { color: '#38bdf8' } }}>Payment Methods</MuiLink>
              <MuiLink id="f_link_refund" href="#" color="inherit" sx={{ textDecoration: 'none', color: '#94a3b8', '&:hover': { color: '#38bdf8' } }}>Refund Policy</MuiLink>
            </Box>
          </Box>

          <Box id="footer_col_contact">
            <Typography variant="subtitle2" color="white" sx={{ mb: 2, textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 700 }}>
              Corporate Contacts
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, color: '#94a3b8' }}>
              <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
                <MapPin size={16} />
                <Typography variant="body2">1600 Amphitheatre Pkwy, Mountain View, CA</Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
                <Mail size={16} />
                <Typography variant="body2">support@eshoproc.com</Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
                <Phone size={16} />
                <Typography variant="body2">+1 (800) 555-9000</Typography>
              </Box>
            </Box>
          </Box>
        </Box>

        <Box sx={{ borderTop: '1px solid #334155', pt: 4, display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 2 }}>
          <Typography variant="body2" sx={{ color: '#64748b' }}>
            &copy; {new Date().getFullYear()} eShop Pro Global Inc. All rights reserved.
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, color: '#64748b' }}>
            <Typography variant="body2">Powered by Google Cloud & Stripe</Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};
