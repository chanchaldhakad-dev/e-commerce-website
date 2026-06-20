import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { CATEGORIES } from '../data/mockProducts';
import {
  Box,
  Button,
  Container,
  Typography,
  Card,
  CardMedia,
  CardContent,
  Rating,
  Chip
} from '@mui/material';
import { ShoppingCart, MoveRight, Award, Truck, ShieldCheck, RefreshCw } from 'lucide-react';

export const Home: React.FC = () => {
  const { products, addToCart } = useShop();
  const navigate = useNavigate();

  // Get featured products
  const featuredProducts = products.filter((p) => p.isFeatured).slice(0, 4);

  const handleCategoryClick = (category: string) => {
    navigate(`/products?category=${encodeURIComponent(category)}`);
  };

  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case 'Electronics': return '🔌';
      case 'Fashion': return '👕';
      case 'Footwear': return '👟';
      case 'Home & Living': return '🏠';
      case 'Sports & Outdoors': return '🏕️';
      default: return '🛍️';
    }
  };

  return (
    <Box id="home_view">
      {/* Hero Banner Section */}
      <Box
        id="home_hero_banner"
        sx={{
          position: 'relative',
          background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
          color: 'white',
          py: { xs: 8, md: 16 },
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage: 'url("https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1500")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.15,
            zIndex: 1
          }
        }}
      >
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 10 }}>
          <Box sx={{ maxWidth: { xs: '100%', md: '700px' } }}>
            <Chip
              id="hero_badge"
              label="SUMMER COLLECTION 2026"
              color="primary"
              sx={{ mb: 2, fontWeight: 'bold', fontSize: '0.75rem', px: 1 }}
            />
            <Typography
              id="hero_headline"
              variant="h1"
              sx={{
                fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4.5rem' },
                fontWeight: 900,
                lineHeight: 1.1,
                mb: 3,
                letterSpacing: '-1.5px'
              }}
            >
              The Future of Premium Shopping
            </Typography>
            <Typography
              id="hero_tagline"
              variant="h5"
              sx={{ mb: 5, color: '#94a3b8', fontWeight: 400, fontSize: { xs: '1.1rem', md: '1.25rem' } }}
            >
              Discover curated hand-crafted audio gear, high fashion statements, and home innovations engineered for exceptional everyday reliability.
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <Button
                id="hero_cta_shop"
                component={Link}
                to="/products"
                variant="contained"
                size="large"
                sx={{
                  px: 4,
                  py: 1.75,
                  borderRadius: '50px',
                  fontWeight: 'bold',
                  textTransform: 'none',
                  fontSize: '1rem',
                  boxShadow: '0 10px 20px rgba(59, 130, 246, 0.3)'
                }}
              >
                Explore Catalog
              </Button>
              <Button
                id="hero_cta_admin"
                component={Link}
                to="/admin"
                variant="outlined"
                size="large"
                sx={{
                  px: 4,
                  py: 1.75,
                  borderRadius: '50px',
                  fontWeight: 'bold',
                  textTransform: 'none',
                  color: 'white',
                  borderColor: 'rgba(255,255,255,0.3)',
                  fontSize: '1rem',
                  '&:hover': {
                    borderColor: 'white',
                    bgcolor: 'rgba(255,255,255,0.05)'
                  }
                }}
              >
                Admin Panel
              </Button>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Trust Badges Features */}
      <Box id="why_us_bar" sx={{ py: 6, bgcolor: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
        <Container maxWidth="lg">
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(4, 1fr)' },
              gap: 4
            }}
          >
            {[
              { icon: <Truck className="text-blue-600" size={28} />, title: 'Free Express Shipping', desc: 'On orders over $150 worldwide' },
              { icon: <ShieldCheck className="text-blue-600" size={28} />, title: 'Stripe Secured Payments', desc: 'PCI-compliant 256-bit encryption' },
              { icon: <RefreshCw className="text-blue-600" size={28} />, title: 'Easy Returns Policy', desc: '30-day satisfaction guarantees' },
              { icon: <Award className="text-blue-600" size={28} />, title: 'Signature Product Warranty', desc: 'Complete coverage for 2 full years' }
            ].map((b, i) => (
              <Box key={i} id={`why_item_${i}`} sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                {b.icon}
                <Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: '700' }}>{b.title}</Typography>
                  <Typography variant="body2" color="text.secondary">{b.desc}</Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* Shoppable Categories Bar */}
      <Container id="home_categories_block" maxWidth="lg" sx={{ py: 10 }}>
        <Box sx={{ mb: 6, textAlign: 'center' }}>
          <Typography variant="h3" component="h2" gutterBottom sx={{ fontWeight: '900', letterSpacing: '-1px' }}>
            Explore Curated Collections
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: '600px', mx: 'auto' }}>
            Browse masterfully created products grouped into clean, easy-to-explore category lines.
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr 1fr', sm: 'repeat(3, 1fr)', md: 'repeat(5, 1fr)' },
            gap: 3,
            justifyContent: 'center'
          }}
        >
          {CATEGORIES.filter(c => c !== 'All').map((cat) => (
            <Card
              key={cat}
              id={`cat_card_${cat.replace(/\s+/g, '')}`}
              onClick={() => handleCategoryClick(cat)}
              sx={{
                textAlign: 'center',
                p: 4,
                cursor: 'pointer',
                borderRadius: '24px',
                border: '1px solid #f1f5f9',
                boxShadow: 'none',
                bgcolor: '#f8fafc',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  bgcolor: 'white',
                  borderColor: 'primary.main',
                  boxShadow: '0 12px 24px rgba(0,0,0,0.05)'
                }
              }}
            >
              <Typography id={`cat_emoji_${cat.replace(/\s+/g, '')}`} variant="h2" sx={{ mb: 2, filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.1))' }}>
                {getCategoryIcon(cat)}
              </Typography>
              <Typography id={`cat_label_${cat.replace(/\s+/g, '')}`} variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                {cat}
              </Typography>
            </Card>
          ))}
        </Box>
      </Container>

      {/* Featured Products Showcase */}
      <Box id="home_featured_block" sx={{ py: 10, bgcolor: '#f8fafc' }}>
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mb: 6, flexWrap: 'wrap', gap: 2 }}>
            <Box>
              <Typography id="featured_title" variant="h3" component="h2" sx={{ fontWeight: 900, mb: 1, letterSpacing: '-1px' }}>
                Featured Highlights
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Our design crew's hand-picked selection of top-rated items.
              </Typography>
            </Box>
            <Button
              id="view_catalog_btn"
              component={Link}
              to="/products"
              endIcon={<MoveRight size={16} />}
              sx={{ fontWeight: 'bold', textTransform: 'none' }}
            >
              See All Items
            </Button>
          </Box>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(4, 1fr)' },
              gap: 4
            }}
          >
            {featuredProducts.map((p) => (
              <Card
                key={p.id}
                id={`featured_prod_card_${p.id}`}
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  borderRadius: 4,
                  border: '1px solid #f1f5f9',
                  boxShadow: 'none',
                  position: 'relative',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  '&:hover': {
                    boxShadow: '0 20px 30px rgba(0,0,0,0.06)',
                    transform: 'translateY(-6px)'
                  }
                }}
              >
                <Chip
                  id={`featured_tag_${p.id}`}
                  label="FEATURED"
                  size="small"
                  color="primary"
                  sx={{ position: 'absolute', top: 12, left: 12, fontWeight: 'bold', fontSize: '0.65rem', zIndex: 1 }}
                />
                <CardMedia
                  id={`product_card_img_${p.id}`}
                  component="img"
                  height="200"
                  image={p.image}
                  alt={p.name}
                  sx={{ objectFit: 'cover', bgcolor: '#f1f5f9' }}
                />
                <CardContent sx={{ p: 2.5, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                  <Typography id={`featured_category_${p.id}`} variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase', fontWeight: 'bold', mb: 1 }}>
                    {p.category}
                  </Typography>
                  <Typography
                    id={`featured_name_${p.id}`}
                    variant="subtitle1"
                    component={Link}
                    to={`/product/${p.id}`}
                    sx={{
                      fontWeight: 'bold',
                      color: 'text.primary',
                      textDecoration: 'none',
                      lineHeight: 1.3,
                      mb: 1,
                      '&:hover': { color: 'primary.main' },
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                      height: '2.6rem'
                    }}
                  >
                    {p.name}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1.5 }}>
                    <Rating value={p.rating} readOnly precision={0.5} size="small" />
                    <Typography variant="caption" color="text.secondary">
                      ({p.numReviews})
                    </Typography>
                  </Box>
                  <Box sx={{ mt: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography id={`featured_price_${p.id}`} variant="h6" color="text.primary" sx={{ fontWeight: 900 }}>
                      ${p.price.toFixed(2)}
                    </Typography>
                    {p.countInStock > 0 ? (
                      <Button
                        id={`featured_add_btn_${p.id}`}
                        variant="outlined"
                        size="small"
                        onClick={() => addToCart(p, 1)}
                        startIcon={<ShoppingCart size={14} />}
                        sx={{ textTransform: 'none', fontWeight: 'bold', borderRadius: '20px' }}
                      >
                        Add to Cart
                      </Button>
                    ) : (
                      <Chip label="Sold Out" size="small" color="error" variant="outlined" />
                    )}
                  </Box>
                </CardContent>
              </Card>
            ))}
          </Box>
        </Container>
      </Box>

      {/* Promocode Banner */}
      <Container id="home_advert" maxWidth="lg" sx={{ py: 10 }}>
        <Box
          sx={{
            background: 'radial-gradient(ellipse at center, #2563eb 0%, #1d4ed8 100%)',
            color: 'white',
            borderRadius: 8,
            p: { xs: 5, md: 8 },
            position: 'relative',
            overflow: 'hidden',
            boxShadow: '0 10px 30px rgba(29, 78, 216, 0.25)'
          }}
        >
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '2fr 1fr' },
              gap: 4,
              alignItems: 'center'
            }}
          >
            <Box id="advert_text">
              <Typography variant="h6" sx={{ color: 'primary.light', mb: 1, letterSpacing: '1px', fontWeight: 'bold' }}>
                LIMITED TIME EXCLUSIVE PROMO
              </Typography>
              <Typography variant="h3" sx={{ mb: 2, letterSpacing: '-1px', fontWeight: 900 }}>
                Join Membership & Take 10% Off
              </Typography>
              <Typography variant="body1" sx={{ color: '#eff6ff', mb: 0, opacity: 0.9 }}>
                Sign up for an online eShop account and receive your coupon immediately. Keep track of orders, maintain profile addresses, and enjoy seamless Stripe transactions.
              </Typography>
            </Box>
            <Box sx={{ textAlign: { xs: 'left', md: 'right' } }}>
              <Button
                id="advert_signup_btn"
                component={Link}
                to="/register"
                variant="contained"
                size="large"
                sx={{
                  bgcolor: 'white',
                  color: 'primary.main',
                  fontWeight: '900',
                  px: 4,
                  py: 1.75,
                  borderRadius: '50px',
                  textTransform: 'none',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                  '&:hover': {
                    bgcolor: '#f1f5f9'
                  }
                }}
              >
                Create Account
              </Button>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};
