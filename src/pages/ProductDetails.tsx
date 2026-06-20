import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { Product } from '../types';
import {
  Box,
  Container,
  Typography,
  Rating,
  Button,
  IconButton,
  Card,
  CardMedia,
  CardContent,
  Chip,
  Divider,
  Alert
} from '@mui/material';
import { ShoppingCart, Minus, Plus, ChevronLeft, Award, ShieldCheck } from 'lucide-react';

export const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { products, addToCart } = useShop();

  const [product, setProduct] = useState<Product | null>(null);
  const [qty, setQty] = useState<number>(1);
  const [addedAlert, setAddedAlert] = useState<boolean>(false);

  // Load product detail matching ID
  useEffect(() => {
    if (id && products.length > 0) {
      const match = products.find((p) => p.id === id);
      setProduct(match || null);
      setQty(1); // reset quantity counter on detail switch
    }
  }, [id, products]);

  if (!product) {
    return (
      <Container id="details_404_view" maxWidth="sm" sx={{ py: 12, textAlign: 'center' }}>
        <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>
          Product Not Found
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 4 }}>
          We could not locate the active product in our system. It may have been updated or removed by the administrator.
        </Typography>
        <Button id="p404_back_btn" variant="contained" component={Link} to="/products" startIcon={<ChevronLeft size={16} />}>
          View All Products
        </Button>
      </Container>
    );
  }

  // Related products logic (same category, exclude current product)
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const incrementQty = () => {
    setQty((prev) => Math.min(product.countInStock, prev + 1));
  };

  const decrementQty = () => {
    setQty((prev) => Math.max(1, prev - 1));
  };

  const handleAddToCartClick = () => {
    addToCart(product, qty);
    setAddedAlert(true);
    setTimeout(() => {
      setAddedAlert(false);
    }, 4000);
  };

  return (
    <Container id={`product_detail_view_${product.id}`} maxWidth="lg" sx={{ py: 8 }}>
      {/* Back to Products link */}
      <Button
        id="detail_back_btn"
        component={Link}
        to="/products"
        startIcon={<ChevronLeft size={16} />}
        sx={{ mb: 4, textTransform: 'none', color: 'text.secondary' }}
      >
        Back to Catalog Listings
      </Button>

      {/* Success Banner Addition banner */}
      {addedAlert && (
        <Alert
          id="item_added_success_alert"
          severity="success"
          variant="filled"
          sx={{ mb: 4, borderRadius: 3, fontWeight: 'bold' }}
        >
          Successfully added {qty}x "{product.name}" to your shopping cart.{' '}
          <Button component={Link} to="/cart" color="inherit" size="small" sx={{ fontWeight: '900', textTransform: 'none', textDecoration: 'underline', ml: 1 }}>
            View Shopping Cart
          </Button>
        </Alert>
      )}

      {/* Primary Detail Multi-column Box */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
          gap: 6,
          mb: 10
        }}
      >
        {/* Detail Image Column */}
        <Box id="detail_image_col">
          <Box
            sx={{
              bgcolor: '#f8fafc',
              borderRadius: 6,
              overflow: 'hidden',
              border: '1px solid #f1f5f9',
              height: { xs: '350px', sm: '500px' },
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(0,0,0,0.02)'
            }}
          >
            <img
              id={`detail_large_img_${product.id}`}
              src={product.image}
              alt={product.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </Box>
        </Box>

        {/* Detail Contents Column */}
        <Box id="detail_info_col">
          <Typography id={`detail_cat_${product.id}`} variant="subtitle2" color="primary.main" sx={{ textTransform: 'uppercase', mb: 1, letterSpacing: '0.5px', fontWeight: 'bold' }}>
            {product.category}
          </Typography>
          <Typography id={`detail_name_${product.id}`} variant="h3" component="h1" gutterBottom sx={{ letterSpacing: '-1px', lineHeight: 1.2, fontWeight: 900 }}>
            {product.name}
          </Typography>

          {/* Reviews Score */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
            <Rating value={product.rating} readOnly precision={0.5} />
            <Typography variant="body2" color="text.secondary">
              ({product.numReviews} Verified User Reviews)
            </Typography>
          </Box>

          {/* Pricing indicator */}
          <Typography id={`detail_price_${product.id}`} variant="h4" color="text.primary" sx={{ mb: 3, fontWeight: 1000 }}>
            ${product.price.toFixed(2)}
          </Typography>

          <Divider sx={{ my: 3 }} />

          {/* Description copy string */}
          <Typography variant="subtitle1" sx={{ mb: 1, fontWeight: 'bold' }}>
            About this Product
          </Typography>
          <Typography id={`detail_description_${product.id}`} variant="body1" color="text.secondary" sx={{ mb: 4, lineHeight: 1.7 }}>
            {product.description}
          </Typography>

          {/* Stock state */}
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', mb: 4 }}>
            <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
              Availability Status:
            </Typography>
            {product.countInStock > 0 ? (
              <Chip id="stock_status_in" label={`In Stock (${product.countInStock} available)`} size="small" color="success" />
            ) : (
              <Chip id="stock_status_out" label="Out of Stock" size="small" color="error" />
            )}
          </Box>

          {/* Purchase Control Actions */}
          {product.countInStock > 0 && (
            <Box sx={{ display: 'flex', gap: 3, alignItems: 'center', flexWrap: 'wrap', mb: 4 }}>
              {/* Quantity Changer */}
              <Box
                id="qty_changer_container"
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  bgcolor: '#f1f5f9',
                  borderRadius: '30px',
                  border: '1px solid #cbd5e1',
                  px: 1
                }}
              >
                <IconButton id="qty_dec_btn" onClick={decrementQty} disabled={qty <= 1} size="small" color="inherit">
                  <Minus size={16} />
                </IconButton>
                <Typography id="qty_value_label" sx={{ px: 2, fontWeight: 'bold', width: '32px', textAlign: 'center' }}>
                  {qty}
                </Typography>
                <IconButton id="qty_inc_btn" onClick={incrementQty} disabled={qty >= product.countInStock} size="small" color="inherit">
                  <Plus size={16} />
                </IconButton>
              </Box>

              {/* Purchase CTA */}
              <Button
                id="add_to_cart_detail_btn"
                variant="contained"
                size="large"
                startIcon={<ShoppingCart size={20} />}
                onClick={handleAddToCartClick}
                sx={{
                  flexGrow: 1,
                  py: 1.75,
                  borderRadius: '30px',
                  fontWeight: 'bold',
                  boxShadow: '0 8px 16px rgba(59, 130, 246, 0.25)',
                  textTransform: 'none'
                }}
              >
                Add to Cart Total
              </Button>
            </Box>
          )}

          {/* Product Guarantee icons */}
          <Box id="product_guarantee" sx={{ display: 'flex', gap: 3, mt: 4, bgcolor: '#f8fafc', p: 2.5, borderRadius: 3 }}>
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
              <ShieldCheck size={16} className="text-blue-600" />
              <Typography variant="caption" sx={{ fontWeight: 'bold' }}>Secure checkout via Stripe</Typography>
            </Box>
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
              <Award size={16} className="text-blue-600" />
              <Typography variant="caption" sx={{ fontWeight: 'bold' }}>Original eShop Pro Quality</Typography>
            </Box>
          </Box>
        </Box>
      </Box>

      <Divider sx={{ my: 6 }} />

      {/* Related Products Rows */}
      {relatedProducts.length > 0 && (
        <Box id="related_products_block">
          <Typography variant="h5" sx={{ mb: 4, letterSpacing: '-0.5px', fontWeight: 900 }}>
            Products Related Content
          </Typography>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                sm: 'repeat(2, 1fr)',
                md: 'repeat(4, 1fr)'
              },
              gap: 3
            }}
          >
            {relatedProducts.map((p) => (
              <Card
                key={p.id}
                id={`related_card_${p.id}`}
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  borderRadius: 3,
                  border: '1px solid #f1f5f9',
                  boxShadow: 'none',
                  transition: 'all 0.2s',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: '0 8px 16px rgba(0,0,0,0.04)'
                  }
                }}
              >
                <CardMedia
                  id={`related_img_${p.id}`}
                  component="img"
                  height="160"
                  image={p.image}
                  alt={p.name}
                  sx={{ objectFit: 'cover' }}
                />
                <CardContent sx={{ p: 2, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                  <Typography
                    id={`related_name_${p.id}`}
                    variant="subtitle2"
                    component={Link}
                    to={`/product/${p.id}`}
                    sx={{
                      fontWeight: 'bold',
                      color: 'text.primary',
                      textDecoration: 'none',
                      lineHeight: 1.3,
                      mb: 1,
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                      height: '2.4rem'
                    }}
                  >
                    {p.name}
                  </Typography>
                  <Box sx={{ mt: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography id={`related_price_${p.id}`} variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                      ${p.price.toFixed(2)}
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            ))}
          </Box>
        </Box>
      )}
    </Container>
  );
};
