import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { ShippingAddress } from '../types';
import {
  Box,
  Container,
  Typography,
  TextField,
  Paper,
  Button,
  Divider,
  List,
  ListItem,
  ListItemText,
  Alert,
  CircularProgress,
  Collapse
} from '@mui/material';
import { CreditCard, ShieldCheck, ShoppingBag, Landmark } from 'lucide-react';

export const Checkout: React.FC = () => {
  const { cart, getCartTotal, placeOrder, user } = useShop();
  const navigate = useNavigate();

  // Shipping Address Form State
  const [address, setAddress] = useState<ShippingAddress>({
    fullName: user?.displayName || '',
    addressLine1: user?.address || '',
    city: '',
    postalCode: '',
    country: 'United States',
    phone: user?.phoneNumber || ''
  });

  // Credit Card Form State
  const [cardNo, setCardNo] = useState<string>('');
  const [cardExpiry, setCardExpiry] = useState<string>('');
  const [cardCvc, setCardCVC] = useState<string>('');
  
  // UI states
  const [paymentLoading, setPaymentLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [successOrder, setSuccessOrder] = useState<any>(null);

  // Math variables
  const subtotal = getCartTotal();
  const tax = Number((subtotal * 0.08).toFixed(2));
  const shipping = subtotal > 150 ? 0 : 15;
  const grandTotal = Number((subtotal + tax + shipping).toFixed(2));

  const handleInputChange = (field: keyof ShippingAddress, value: string) => {
    setAddress((prev) => ({ ...prev, [field]: value }));
  };

  const handleApplyTestCard = () => {
    setCardNo('4242 4242 4242 4242');
    setCardExpiry('12/28');
    setCardCVC('382');
  };

  const handleCardNoFormatter = (val: string) => {
    const numbersOnly = val.replace(/\D/g, '');
    const formatted = numbersOnly.match(/.{1,4}/g)?.join(' ') || numbersOnly;
    setCardNo(formatted.substring(0, 19)); // allow max 16 digits + 3 spaces
  };

  const handleExpiryInput = (val: string) => {
    const numbersOnly = val.replace(/\D/g, '');
    let formatted = numbersOnly;
    if (numbersOnly.length > 2) {
      formatted = `${numbersOnly.substring(0, 2)}/${numbersOnly.substring(2, 4)}`;
    }
    setCardExpiry(formatted.substring(0, 5));
  };

  const handleCvcInput = (val: string) => {
    const numbersOnly = val.replace(/\D/g, '');
    setCardCVC(numbersOnly.substring(0, 4));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    // Shipping Address Validations
    if (!address.fullName || !address.addressLine1 || !address.city || !address.postalCode || !address.phone) {
      setErrorMessage('Please fill out all shipping address required fields.');
      return;
    }

    // Payment Validations
    const cleanedCard = cardNo.replace(/\s+/g, '');
    if (cleanedCard.length < 13 || cleanedCard.length > 19) {
      setErrorMessage('Please enter a valid Credit or Debit card number.');
      return;
    }

    if (!cardExpiry || !cardExpiry.includes('/')) {
      setErrorMessage('Please enter a valid card expiration date (MM/YY format).');
      return;
    }

    if (cardCvc.length < 3) {
      setErrorMessage('Please enter a valid 3 or 4-digit CVC code.');
      return;
    }

    // Trigger secure checkout simulator
    setPaymentLoading(true);
    try {
      // Simulate Stripe latency
      await new Promise((resolve) => setTimeout(resolve, 2500));
      
      const createdOrder = await placeOrder(address, 'tok_stripe_success_' + Math.random().toString(36).substring(3, 8));
      setSuccessOrder(createdOrder);
    } catch (err: any) {
      setErrorMessage(err.message || 'Payment authentication failed. Review your credit options.');
    } finally {
      setPaymentLoading(false);
    }
  };

  if (cart.length === 0 && !successOrder) {
    return (
      <Container id="checkout_idle_view" maxWidth="sm" sx={{ py: 12, textAlign: 'center' }}>
        <Typography variant="h5" sx={{ fontWeight: 'bold' }}>Checkout Session Closed</Typography>
        <Typography color="text.secondary" sx={{ mb: 4, mt: 1 }}>
          You have no items inside your cart. Return to catalog to select products.
        </Typography>
        <Button id="chk_back_catalog" variant="contained" onClick={() => navigate('/products')}>
          Go to Product Catalog
        </Button>
      </Container>
    );
  }

  // Payment Success screen layout
  if (successOrder) {
    return (
      <Container id="payment_success_view" maxWidth="sm" sx={{ py: 12, textAlign: 'center' }}>
        <Box sx={{ bgcolor: '#ecfdf5', p: 4, borderRadius: '50%', width: 120, height: 120, display: 'flex', alignItems: 'center', justifyContent: 'center', mx: 'auto', mb: 4 }}>
          <ShieldCheck size={64} style={{ color: '#10b981' }} />
        </Box>
        <Typography variant="h3" color="success.main" gutterBottom sx={{ fontWeight: 1000, letterSpacing: '-1px' }}>
          Payment Processed
        </Typography>
        <Typography variant="h6" sx={{ mb: 1, fontWeight: 'bold' }}>
          Thank you for your order, {address.fullName}!
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 4 }}>
          Your Stripe order ID is <strong>{successOrder.id}</strong>. We've sent an electronic receipt validation and delivery trackers to your customer email.
        </Typography>

        <Paper sx={{ p: 3, mb: 4, bgcolor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 4, textAlign: 'left' }}>
          <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 'bold' }}>
            Delivery Overview:
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {address.addressLine1}, {address.city}, {address.postalCode}, {address.country}
          </Typography>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2, pt: 2, borderTop: '1px solid #e2e8f0' }}>
            <Typography variant="subtitle2">Amount Charged securely:</Typography>
            <Typography variant="subtitle2" color="primary.main" sx={{ fontWeight: 950 }}>
              ${grandTotal.toFixed(2)}
            </Typography>
          </Box>
        </Paper>

        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
          <Button id="success_orders_btn" variant="contained" onClick={() => navigate('/orders')} sx={{ borderRadius: 6, textTransform: 'none', fontWeight: 'bold' }}>
            View Order Receipt Logs
          </Button>
          <Button id="success_home_btn" variant="outlined" onClick={() => navigate('/')} sx={{ borderRadius: 6, textTransform: 'none', fontWeight: 'bold' }}>
            Go to Homepage
          </Button>
        </Box>
      </Container>
    );
  }

  return (
    <Container id="checkout_stepper_view" maxWidth="lg" sx={{ py: 8 }}>
      <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 1000, letterSpacing: '-1.5px' }}>
        Stripe Checkout Core
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 6 }}>
        Provide your shipping details and simulate card transactions safety inside our sandbox.
      </Typography>

      <Box component="form" onSubmit={handleFormSubmit}>
        {/* Outermost multi-column layout using standard CSS Grid */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '2fr 1fr' },
            gap: 4
          }}
        >
          {/* Shipping Forms + Card Column */}
          <Box id="checkout_left_col">
            {/* Shipping Address Forms Block */}
            <Paper sx={{ p: 4, mb: 4, borderRadius: 4, border: '1px solid #e2e8f0', boxShadow: 'none' }}>
              <Typography variant="h6" sx={{ mb: 3, display: 'flex', gap: 1, alignItems: 'center', fontWeight: 'bold' }}>
                <ShoppingBag size={20} className="text-blue-600" />
                <span>1. Shipping Credentials</span>
              </Typography>

              {/* Form inputs grid */}
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
                  gap: 3
                }}
              >
                <TextField
                  id="chk_fullName"
                  label="Recipient Full Name"
                  variant="outlined"
                  fullWidth
                  required
                  value={address.fullName}
                  onChange={(e) => handleInputChange('fullName', e.target.value)}
                />
                <TextField
                  id="chk_phone"
                  label="Contact Phone Number"
                  variant="outlined"
                  fullWidth
                  required
                  value={address.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                />
                <Box sx={{ gridColumn: { xs: 'span 1', sm: 'span 2' } }}>
                  <TextField
                    id="chk_address"
                    label="Street Address Line 1"
                    variant="outlined"
                    fullWidth
                    required
                    value={address.addressLine1}
                    onChange={(e) => handleInputChange('addressLine1', e.target.value)}
                  />
                </Box>
                <TextField
                  id="chk_city"
                  label="City / Region"
                  variant="outlined"
                  fullWidth
                  required
                  value={address.city}
                  onChange={(e) => handleInputChange('city', e.target.value)}
                />
                <TextField
                  id="chk_postalCode"
                  label="ZIP / Postal Code"
                  variant="outlined"
                  fullWidth
                  required
                  value={address.postalCode}
                  onChange={(e) => handleInputChange('postalCode', e.target.value)}
                />
                <Box sx={{ gridColumn: { xs: 'span 1', sm: 'span 2' } }}>
                  <TextField
                    id="chk_country"
                    label="Country"
                    variant="outlined"
                    fullWidth
                    required
                    value={address.country}
                    onChange={(e) => handleInputChange('country', e.target.value)}
                  />
                </Box>
              </Box>
            </Paper>

            {/* Credit Card Details Block */}
            <Paper sx={{ p: 4, borderRadius: 4, border: '1px solid #e2e8f0', boxShadow: 'none' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 1 }}>
                <Typography variant="h6" sx={{ display: 'flex', gap: 1, alignItems: 'center', fontWeight: 'bold' }}>
                  <CreditCard size={20} className="text-blue-600" />
                  <span>2. Secure Stripe Card Details</span>
                </Typography>
                <Button id="chk_autocard_btn" variant="outlined" size="small" onClick={handleApplyTestCard} sx={{ textTransform: 'none', fontWeight: 'bold', fontSize: '0.75rem', borderRadius: 2 }}>
                  Use Stripe Test Card
                </Button>
              </Box>

              {/* Informative helper about test cards */}
              <Alert id="stripe_testcard_info" severity="info" sx={{ mb: 3, borderRadius: 3 }}>
                You can write any standard Stripe credentials like card numbers starting with <strong>4242 4242...</strong> or click the test card button.
              </Alert>

              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', sm: '2fr 1fr 1fr' },
                  gap: 3
                }}
              >
                <TextField
                  id="chk_card_no"
                  label="Secure Credit Card Number"
                  placeholder="4242 4242 4242 4242"
                  variant="outlined"
                  fullWidth
                  required
                  value={cardNo}
                  onChange={(e) => handleCardNoFormatter(e.target.value)}
                />
                <TextField
                  id="chk_card_expiry"
                  label="Expiry (MM/YY)"
                  placeholder="12/28"
                  variant="outlined"
                  fullWidth
                  required
                  value={cardExpiry}
                  onChange={(e) => handleExpiryInput(e.target.value)}
                />
                <TextField
                  id="chk_card_cvc"
                  label="CVC / CVV"
                  placeholder="382"
                  type="password"
                  variant="outlined"
                  fullWidth
                  required
                  value={cardCvc}
                  onChange={(e) => handleCvcInput(e.target.value)}
                />
              </Box>
            </Paper>
          </Box>

          {/* Pricing Summary column */}
          <Box id="checkout_right_col">
            <Paper sx={{ p: 4, mb: 4, border: '1px solid #cbd5e1', borderRadius: 4, boxShadow: 'none' }}>
              <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold' }}>
                In Cart Overview
              </Typography>

              {/* Cart List review mini-view */}
              <List disablePadding sx={{ mb: 3 }}>
                {cart.map((item) => (
                  <ListItem key={item.product.id} sx={{ px: 0, py: 1.5, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <ListItemText
                      id={`chk_order_item_details_${item.product.id}`}
                      secondary={`Qty: ${item.quantity} x $${item.product.price.toFixed(2)}`}
                    >
                      <Typography noWrap sx={{ fontSize: '0.85rem', fontWeight: 'bold', display: 'block', maxWidth: '180px' }}>
                        {item.product.name}
                      </Typography>
                    </ListItemText>
                    <Typography variant="body2" sx={{ mt: 0.5, fontWeight: 'bold' }}>
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </Typography>
                  </ListItem>
                ))}
              </List>

              <Divider sx={{ my: 2 }} />

              {/* Aggregates invoice lines */}
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2" color="text.secondary">Order Subtotal</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 'bold' }}>${subtotal.toFixed(2)}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2" color="text.secondary">VAT Tax (8%)</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 'bold' }}>${tax.toFixed(2)}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2" color="text.secondary">Express Delivery</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 'bold', color: shipping === 0 ? 'success.main' : 'text.primary' }}>
                    {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                  </Typography>
                </Box>

                <Divider sx={{ my: 1.5 }} />

                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>Total Charge</Typography>
                  <Typography variant="subtitle1" color="primary.main" sx={{ fontWeight: 950 }}>
                    ${grandTotal.toFixed(2)}
                  </Typography>
                </Box>
              </Box>

              {/* Output Error if any fails validations */}
              <Collapse in={!!errorMessage}>
                <Alert severity="error" sx={{ mt: 3, borderRadius: 2 }}>
                  {errorMessage}
                </Alert>
              </Collapse>

              {/* Purchase Trigger processing control button */}
              <Button
                id="chk_submit_payment_btn"
                type="submit"
                fullWidth
                variant="contained"
                size="large"
                disabled={paymentLoading}
                startIcon={paymentLoading ? <CircularProgress size={18} color="inherit" /> : <Landmark size={18} />}
                sx={{
                  mt: 3,
                  py: 1.75,
                  borderRadius: 6,
                  fontWeight: 'bold',
                  textTransform: 'none',
                  fontSize: '1rem',
                  boxShadow: '0 8px 16px rgba(59, 130, 246, 0.2)'
                }}
              >
                {paymentLoading ? 'Authorizing Sandbox Stripe...' : `Pay Invoice $${grandTotal.toFixed(2)}`}
              </Button>
            </Paper>
          </Box>
        </Box>
      </Box>
    </Container>
  );
};
