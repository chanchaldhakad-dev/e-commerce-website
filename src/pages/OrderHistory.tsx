import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { Order } from '../types';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Chip,
  Divider,
  Button,
  Collapse,
  IconButton,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Avatar
} from '@mui/material';
import { History, Calendar, ChevronDown, ChevronUp, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';

export const OrderHistory: React.FC = () => {
  const { orders, user } = useShop();
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);

  // Filter orders related ONLY to the logged-in user
  const myOrders = orders.filter((o) => o.userId === user?.uid);

  const toggleOrderExpand = (orderId: string) => {
    setExpandedOrder((prev) => (prev === orderId ? null : orderId));
  };

  const setStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'Paid': return { bgcolor: '#ecfdf5', color: '#10b981', border: '1px solid #a7f3d0' };
      case 'Shipped': return { bgcolor: '#eff6ff', color: '#3b82f6', border: '1px solid #bfdbfe' };
      case 'Delivered': return { bgcolor: '#f0fdf4', color: '#16a34a', border: '1px solid #bbf7d0' };
      case 'Cancelled': return { bgcolor: '#fef2f2', color: '#ef4444', border: '1px solid #fecaca' };
      default: return { bgcolor: '#fffbeb', color: '#d97706', border: '1px solid #fde68a' };
    }
  };

  if (myOrders.length === 0) {
    return (
      <Container id="orders_empty_view" maxWidth="sm" sx={{ py: 12, textAlign: 'center' }}>
        <Box sx={{ bgcolor: '#f1f5f9', p: 4, borderRadius: '50%', width: 120, height: 120, display: 'flex', alignItems: 'center', justifyContent: 'center', mx: 'auto', mb: 4 }}>
          <History size={48} className="text-gray-400" />
        </Box>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
          No Order History Yet
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 4 }}>
          You haven't purchased or checked out any packages yet. Your billing logs will appear here.
        </Typography>
        <Button id="order_empty_cta" variant="contained" component={Link} to="/products" sx={{ borderRadius: 6, px: 4, textTransform: 'none', fontWeight: 'bold' }}>
          Browse Catalog
        </Button>
      </Container>
    );
  }

  return (
    <Container id="orders_history_view" maxWidth="md" sx={{ py: 8 }}>
      <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 900, letterSpacing: '-1.5px' }}>
        Your Purchase Ledger
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 6 }}>
        Monitor shipment statuses and transaction histories of your registered premium orders.
      </Typography>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        {myOrders.map((order) => {
          const isExpanded = expandedOrder === order.id;
          const statusStyle = setStatusColor(order.status);
          const totalItemsCount = order.items.reduce((acc, it) => acc + it.quantity, 0);

          return (
            <Card
              id={`order_item_card_${order.id}`}
              key={order.id}
              sx={{
                borderRadius: 4,
                border: '1px solid #e2e8f0',
                boxShadow: 'none',
                overflow: 'hidden',
                transition: 'border-color 0.2s',
                '&:hover': { borderColor: 'primary.main' }
              }}
            >
              <CardContent sx={{ p: 0 }}>
                {/* Header Row summary banner */}
                <Box
                  onClick={() => toggleOrderExpand(order.id)}
                  sx={{
                    p: 3,
                    bgcolor: '#f8fafc',
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 2,
                    cursor: 'pointer',
                    userSelect: 'none'
                  }}
                >
                  <Box sx={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                    {/* Order ID & Date */}
                    <Box>
                      <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 'bold' }}>ORDER ID</Typography>
                      <Typography id={`receipt_order_id_${order.id}`} variant="subtitle2" sx={{ fontFamily: 'monospace', fontWeight: 'bold' }}>
                        {order.id}
                      </Typography>
                    </Box>

                    {/* Order Date */}
                    <Box>
                      <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 'bold' }}>DATE REGISTERED</Typography>
                      <Typography variant="subtitle2" sx={{ display: 'flex', gap: 0.5, alignItems: 'center' }}>
                        <Calendar size={14} className="text-gray-500" />
                        <span>{new Date(order.orderDate).toLocaleDateString(undefined, { dateStyle: 'medium' })}</span>
                      </Typography>
                    </Box>

                    {/* Total billing */}
                    <Box>
                      <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 'bold' }}>TOTAL INVOICE</Typography>
                      <Typography variant="subtitle2" color="primary.main" sx={{ fontWeight: 950 }}>
                        ${order.totalAmount.toFixed(2)}
                      </Typography>
                    </Box>

                    {/* Quantity items */}
                    <Box>
                      <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 'bold' }}>PACKAGE VOLUME</Typography>
                      <Typography variant="subtitle2">
                        {totalItemsCount} {totalItemsCount === 1 ? 'item' : 'items'}
                      </Typography>
                    </Box>
                  </Box>

                  {/* Right hand Status and Accordion Toggle */}
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Chip
                      id={`order_status_badge_${order.id}`}
                      label={order.status.toUpperCase()}
                      size="small"
                      sx={{
                        bgcolor: statusStyle.bgcolor,
                        color: statusStyle.color,
                        fontWeight: 'bold',
                        border: statusStyle.border,
                        fontSize: '0.7rem'
                      }}
                    />
                    <IconButton size="small">
                      {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </IconButton>
                  </Box>
                </Box>

                {/* Collapsed Detailed Items View list */}
                <Collapse in={isExpanded} timeout="auto" unmountOnExit>
                  <Box sx={{ p: 3, borderTop: '1px solid #f1f5f9' }}>
                    <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 'bold' }}>
                      Purchased Items
                    </Typography>

                    {/* Items List */}
                    <List disablePadding>
                      {order.items.map((item) => (
                        <ListItem
                          key={item.product.id}
                          sx={{
                            px: 0,
                            py: 1.5,
                            borderBottom: '1px solid #f1f5f9',
                            '&:last-child': { borderBottom: 0 }
                          }}
                        >
                          <ListItemAvatar>
                            <Avatar
                              src={item.product.image}
                              variant="rounded"
                              sx={{ border: '1px solid #e2e8f0', bgcolor: '#f8fafc' }}
                            />
                          </ListItemAvatar>
                          <ListItemText
                            id={`details_item_label_${item.product.id}`}
                            secondary={`Category: ${item.product.category}`}
                          >
                            <Typography sx={{ fontWeight: 'bold', fontSize: '0.85rem' }}>
                              {item.product.name}
                            </Typography>
                          </ListItemText>
                          <Box sx={{ textAlign: 'right' }}>
                            <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                              ${item.product.price.toFixed(2)}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              Qty: {item.quantity}
                            </Typography>
                          </Box>
                        </ListItem>
                      ))}
                    </List>

                    {/* Metadata summary (Shipping details + payments) inside CSS Grid */}
                    <Box
                      sx={{
                        display: 'grid',
                        gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
                        gap: 3,
                        mt: 2,
                        pt: 2,
                        borderTop: '1px solid #e1e8ed'
                      }}
                    >
                      <Box>
                        <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 'bold' }}>
                          Delivery Credentials:
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Recipient Name: {order.shippingAddress.fullName}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Address: {order.shippingAddress.addressLine1}, {order.shippingAddress.city}, {order.shippingAddress.postalCode}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Contact: {order.shippingAddress.phone}
                        </Typography>
                      </Box>

                      <Box>
                        <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 'bold' }}>
                          Payment Information:
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Gateway Processor: {order.paymentMethod}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Transaction Charge ID: {order.paymentResult?.id || 'N/A'}
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 1, color: 'success.main', fontWeight: 'bold' }}>
                          <Truck size={14} />
                          <Typography variant="body2" sx={{ fontWeight: 'bold', color: 'success.main' }}>
                            Status: Securely Settled ({order.status})
                          </Typography>
                        </Box>
                      </Box>
                    </Box>
                  </Box>
                </Collapse>
              </CardContent>
            </Card>
          );
        })}
      </Box>
    </Container>
  );
};
