import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import {
  Box,
  Container,
  Typography,
  IconButton,
  Button,
  Divider,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Avatar,
  Tooltip
} from '@mui/material';
import { ShoppingCart, Trash2, ArrowRight, Minus, Plus, ChevronLeft, CreditCard } from 'lucide-react';

export const Cart: React.FC = () => {
  const { cart, updateCartQuantity, removeFromCart, getCartTotal, user } = useShop();
  const navigate = useNavigate();

  const handleCheckoutRedirect = () => {
    if (!user) {
      navigate('/login?redirect=checkout');
    } else {
      navigate('/checkout');
    }
  };

  const salesTax = Number((getCartTotal() * 0.08).toFixed(2));
  const shippingCharge = getCartTotal() > 150 ? 0 : 15;
  const grandTotal = Number((getCartTotal() + salesTax + shippingCharge).toFixed(2));

  if (cart.length === 0) {
    return (
      <Container id="cart_empty_view" maxWidth="sm" sx={{ py: 12, textAlign: 'center' }}>
        <Box sx={{ bgcolor: '#f8fafc', p: 4, borderRadius: '50%', width: 120, height: 120, display: 'flex', alignItems: 'center', justifyContent: 'center', mx: 'auto', mb: 4 }}>
          <ShoppingCart size={48} className="text-blue-500" />
        </Box>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
          Your Shopping Cart is Empty
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 4 }}>
          It looks like you haven't added any premium merchandise to your cart yet. Explore our top catalogs to begin!
        </Typography>
        <Button id="cart_empty_cta" variant="contained" component={Link} to="/products" startIcon={<ChevronLeft size={16} />} sx={{ borderRadius: '30px', px: 4, py: 1.5, textTransform: 'none', fontWeight: 'bold' }}>
          Start Shopping
        </Button>
      </Container>
    );
  }

  return (
    <Container id="shopping_cart_view" maxWidth="lg" sx={{ py: 8 }}>
      <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 900, letterSpacing: '-1.5px' }}>
        Your Shopping Cart
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 6 }}>
        Review your curated cart selection and proceed safely to Stripe payment processing.
      </Typography>

      {/* Grid container replaced with robust standard CSS Grid Box */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '2fr 1fr' }, gap: 4 }}>
        {/* Table/List Column on left */}
        <Box id="cart_list_container_col">
          <TableContainer id="cart_table_paper" component={Paper} sx={{ boxShadow: 'none', borderRadius: 4, border: '1px solid #e2e8f0', overflow: 'hidden' }}>
            <Table>
              <TableHead sx={{ bgcolor: '#f8fafc' }}>
                <TableRow>
                  <TableCell id="th_product" sx={{ fontWeight: 'bold' }}>Products</TableCell>
                  <TableCell id="th_price" sx={{ fontWeight: 'bold' }} align="center">Price</TableCell>
                  <TableCell id="th_qty" sx={{ fontWeight: 'bold' }} align="center">Quantity</TableCell>
                  <TableCell id="th_sub" sx={{ fontWeight: 'bold' }} align="right">Subtotal</TableCell>
                  <TableCell id="th_act" align="center"></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {cart.map((item) => {
                  const productTotal = item.product.price * item.quantity;
                  return (
                    <TableRow id={`cart_row_${item.product.id}`} key={item.product.id} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                      {/* Product identity cell */}
                      <TableCell>
                        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                          <Avatar
                            id={`cart_item_avatar_${item.product.id}`}
                            src={item.product.image}
                            alt={item.product.name}
                            variant="rounded"
                            sx={{ width: 70, height: 70, border: '1px solid #eaeaea', bgcolor: '#f1f5f9' }}
                          />
                          <Box sx={{ maxWidth: '220px' }}>
                            <Typography
                              id={`cart_item_name_${item.product.id}`}
                              variant="subtitle2"
                              component={Link}
                              to={`/product/${item.product.id}`}
                              sx={{
                                fontWeight: 'bold',
                                color: 'text.primary',
                                textDecoration: 'none',
                                '&:hover': { color: 'primary.main' },
                                display: '-webkit-box',
                                WebkitLineClamp: 2,
                                WebkitBoxOrient: 'vertical',
                                overflow: 'hidden'
                              }}
                            >
                              {item.product.name}
                            </Typography>
                            <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase' }}>
                              {item.product.category}
                            </Typography>
                          </Box>
                        </Box>
                      </TableCell>

                      {/* Pricing Cell */}
                      <TableCell align="center">
                        <Typography id={`cart_item_unit_price_${item.product.id}`} sx={{ fontWeight: 'bold' }}>
                          ${item.product.price.toFixed(2)}
                        </Typography>
                      </TableCell>

                      {/* Modifier Quantity selector Cell */}
                      <TableCell align="center">
                        <Box
                          id={`cart_modifiers_${item.product.id}`}
                          sx={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            bgcolor: '#f1f5f9',
                            borderRadius: '30px',
                            border: '1px solid #cbd5e1',
                            p: 0.5
                          }}
                        >
                          <IconButton
                            id={`cart_qty_dec_${item.product.id}`}
                            size="small"
                            onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                          >
                            <Minus size={14} />
                          </IconButton>
                          <Typography id={`cart_qty_val_${item.product.id}`} sx={{ px: 1.5, fontSize: '0.85rem', fontWeight: 'bold' }}>
                            {item.quantity}
                          </Typography>
                          <IconButton
                            id={`cart_qty_inc_${item.product.id}`}
                            size="small"
                            onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                            disabled={item.quantity >= item.product.countInStock}
                          >
                            <Plus size={14} />
                          </IconButton>
                        </Box>
                      </TableCell>

                      {/* Calculated line price */}
                      <TableCell align="right">
                        <Typography id={`cart_item_subtotal_${item.product.id}`} sx={{ fontWeight: 900, color: 'primary.main' }}>
                          ${productTotal.toFixed(2)}
                        </Typography>
                      </TableCell>

                      {/* Deletion control */}
                      <TableCell align="center">
                        <Tooltip title="Remove item">
                          <IconButton
                            id={`cart_item_remove_btn_${item.product.id}`}
                            onClick={() => removeFromCart(item.product.id)}
                            color="error"
                            size="small"
                          >
                            <Trash2 size={16} />
                          </IconButton>
                        </Tooltip>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>

          <Button
            id="cart_continue_shopping"
            component={Link}
            to="/products"
            startIcon={<ChevronLeft size={16} />}
            sx={{ mt: 3, textTransform: 'none', color: 'text.secondary', fontWeight: 'bold' }}
          >
            Continue Shopping
          </Button>
        </Box>

        {/* Invoice Summary column on right */}
        <Box id="cart_invoice_summary_col">
          <Paper sx={{ p: 4, borderRadius: 4, border: '1px solid #e2e8f0', boxShadow: 'none', bgcolor: '#f8fafc' }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 3 }}>
              Order Review Summary
            </Typography>

            {/* Calculations lines */}
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography color="text.secondary">Merchandise Subtotal</Typography>
                <Typography id="subtotal_sum" sx={{ fontWeight: 'bold' }}>${getCartTotal().toFixed(2)}</Typography>
              </Box>

              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography color="text.secondary">Estimated VAT / Sales Tax (8%)</Typography>
                <Typography id="taxes_sum" sx={{ fontWeight: 'bold' }}>${salesTax.toFixed(2)}</Typography>
              </Box>

              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography color="text.secondary">Express Handling Shipping</Typography>
                <Typography id="shipping_sum" sx={{ fontWeight: 'bold' }}>
                  {shippingCharge === 0 ? <span className="text-green-600 font-bold">FREE</span> : `$${shippingCharge.toFixed(2)}`}
                </Typography>
              </Box>

              {shippingCharge > 0 && (
                <Typography variant="caption" color="text.secondary" align="right">
                  Add <strong>${(150 - getCartTotal()).toFixed(2)}</strong> more to unlock FREE Express Handling Shipping!
                </Typography>
              )}

              <Divider sx={{ my: 1 }} />

              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>Grand Grand Total</Typography>
                <Typography id="grand_total_sum" variant="h6" color="primary.main" sx={{ fontWeight: 950 }}>${grandTotal.toFixed(2)}</Typography>
              </Box>
            </Box>

            <Button
              id="cart_checkout_btn"
              onClick={handleCheckoutRedirect}
              fullWidth
              size="large"
              variant="contained"
              endIcon={<ArrowRight size={18} />}
              sx={{
                mt: 4,
                py: 1.75,
                borderRadius: '30px',
                fontWeight: 'bold',
                textTransform: 'none',
                boxShadow: '0 8px 16px rgba(59, 130, 246, 0.25)'
              }}
            >
              Secure Stripe Checkout
            </Button>

            {/* Visual payment indicators */}
            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mt: 3, opacity: 0.6 }}>
              <CreditCard size={20} />
              <Typography variant="caption" sx={{ mt: 0.1 }}>PCI Secure processing via Stripe</Typography>
            </Box>
          </Paper>
        </Box>
      </Box>
    </Container>
  );
};
