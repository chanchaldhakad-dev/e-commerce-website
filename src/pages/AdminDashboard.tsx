import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { CATEGORIES } from '../data/mockProducts';
import { Product, Order } from '../types';
import {
  Box,
  Container,
  Typography,
  Paper,
  Tabs,
  Tab,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Avatar,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormControlLabel,
  Checkbox,
  Chip,
  Alert,
  Collapse
} from '@mui/material';
import {
  DollarSign,
  ShoppingBag,
  Plus,
  Trash2,
  Edit,
  Package
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { products, orders, addProduct, updateProduct, deleteProduct, updateOrderStatus } = useShop();

  // Selected Tab controller: 0 = KPIs, 1 = Products, 2 = Orders
  const [activeTab, setActiveTab] = useState<number>(0);

  // Dialog actions state
  const [productDialog, setProductDialog] = useState<{ open: boolean; mode: 'add' | 'edit'; target?: Product }>({
    open: false,
    mode: 'add'
  });

  const [formName, setFormName] = useState('');
  const [formDesc, setFormDesc] = useState('');
  const [formCategory, setFormCategory] = useState('Electronics');
  const [formPrice, setFormPrice] = useState('99.99');
  const [formImage, setFormImage] = useState('');
  const [formStock, setFormStock] = useState('10');
  const [formFeatured, setFormFeatured] = useState<boolean>(false);

  const [alertMsg, setAlertMsg] = useState('');
  const [alertSeverity, setAlertSeverity] = useState<'success' | 'error'>('success');

  // Load KPI totals
  const totalRevenue = orders.reduce((sum, o) => {
    return o.status !== 'Cancelled' ? sum + o.totalAmount : sum;
  }, 0);
  const totalOrdersCount = orders.length;
  const productsCount = products.length;

  const handleTabChange = (_: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  const handleOpenAddDialog = () => {
    setFormName('');
    setFormDesc('');
    setFormCategory('Electronics');
    setFormPrice('99.99');
    setFormImage('https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=600');
    setFormStock('10');
    setFormFeatured(false);
    setProductDialog({ open: true, mode: 'add' });
  };

  const handleOpenEditDialog = (p: Product) => {
    setFormName(p.name);
    setFormDesc(p.description);
    setFormCategory(p.category);
    setFormPrice(p.price.toString());
    setFormImage(p.image);
    setFormStock(p.countInStock.toString());
    setFormFeatured(p.isFeatured);
    setProductDialog({ open: true, mode: 'edit', target: p });
  };

  const handleCloseDialog = () => {
    setProductDialog({ open: false, mode: 'add' });
  };

  // Product Submit trigger (Add or Edit)
  const handleProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAlertMsg('');

    if (!formName.trim() || !formDesc.trim() || !formImage.trim()) {
      setAlertMsg('Please fill in Name, Description, and Image parameters.');
      setAlertSeverity('error');
      return;
    }

    const priceNum = parseFloat(formPrice);
    const stockNum = parseInt(formStock);

    if (isNaN(priceNum) || priceNum <= 0) {
      setAlertMsg('Pricing value must be a positive number.');
      setAlertSeverity('error');
      return;
    }

    if (isNaN(stockNum) || stockNum < 0) {
      setAlertMsg('Stock count value must be 0 or more.');
      setAlertSeverity('error');
      return;
    }

    const payload = {
      name: formName,
      description: formDesc,
      category: formCategory,
      price: priceNum,
      image: formImage,
      rating: productDialog.mode === 'edit' && productDialog.target ? productDialog.target.rating : 4.5,
      numReviews: productDialog.mode === 'edit' && productDialog.target ? productDialog.target.numReviews : 10,
      countInStock: stockNum,
      isFeatured: formFeatured
    };

    try {
      if (productDialog.mode === 'add') {
        await addProduct(payload);
        setAlertMsg(`Successfully added brand new product "${formName}".`);
        setAlertSeverity('success');
      } else if (productDialog.mode === 'edit' && productDialog.target) {
        await updateProduct(productDialog.target.id, payload);
        setAlertMsg(`Successfully modified details of "${formName}".`);
        setAlertSeverity('success');
      }
      handleCloseDialog();
      setTimeout(() => setAlertMsg(''), 5000);
    } catch (err: any) {
      setAlertMsg(err.message || 'Error executing action.');
      setAlertSeverity('error');
    }
  };

  const handleDeleteProductClick = async (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to delete product: "${name}"?`)) {
      try {
        await deleteProduct(id);
        setAlertMsg(`Successfully deleted product "${name}" from store records.`);
        setAlertSeverity('success');
        setTimeout(() => setAlertMsg(''), 5000);
      } catch (err: any) {
        setAlertMsg(err.message || 'Deletion error.');
        setAlertSeverity('error');
      }
    }
  };

  const handleOrderStatusChange = async (orderId: string, status: Order['status']) => {
    try {
      await updateOrderStatus(orderId, status);
      setAlertMsg(`Successfully updated order ${orderId} status to "${status}".`);
      setAlertSeverity('success');
      setTimeout(() => setAlertMsg(''), 5000);
    } catch (err: any) {
      setAlertMsg(err.message || 'Order transition error.');
      setAlertSeverity('error');
    }
  };

  const setStatusStyle = (status: Order['status']) => {
    switch (status) {
      case 'Paid': return { bgcolor: '#ecfdf5', color: '#10b981', border: '1px solid #a7f3d0' };
      case 'Shipped': return { bgcolor: '#eff6ff', color: '#3b82f6', border: '1px solid #bfdbfe' };
      case 'Delivered': return { bgcolor: '#f0fdf4', color: '#16a34a', border: '1px solid #bbf7d0' };
      case 'Cancelled': return { bgcolor: '#fef2f2', color: '#ef4444', border: '1px solid #fecaca' };
      default: return { bgcolor: '#fffbeb', color: '#d97706', border: '1px solid #fde68a' };
    }
  };

  return (
    <Container id="admin_dashboard_view" maxWidth="lg" sx={{ py: 8 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 5, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h3" component="h1" sx={{ fontWeight: 1000, letterSpacing: '-1.5px' }}>
            eShop Administration Panel
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Perform catalog CRUD updates, check financial statistics, and manage order pipelines.
          </Typography>
        </Box>
        <Chip label="ONLINE ADMIN SECURITY ENVIRONMENT" color="error" variant="outlined" sx={{ fontWeight: 'bold', fontSize: '0.7rem' }} />
      </Box>

      {/* Notifications messages */}
      <Collapse in={!!alertMsg}>
        <Alert severity={alertSeverity} sx={{ mb: 4, borderRadius: 3, fontWeight: 'bold' }}>
          {alertMsg}
        </Alert>
      </Collapse>

      {/* Tab Selectors selectors */}
      <Paper sx={{ mb: 4, borderRadius: 3, overflow: 'hidden', boxShadow: 'none', border: '1px solid #e2e8f0' }}>
        <Tabs
          id="admin_tabs_row"
          value={activeTab}
          onChange={handleTabChange}
          indicatorColor="primary"
          textColor="primary"
          variant="scrollable"
          scrollButtons="auto"
        >
          <Tab label="Enterprise Metrology KPIs" sx={{ textTransform: 'none', fontWeight: 'bold', py: 2 }} />
          <Tab label="Catalog Core Inventory" sx={{ textTransform: 'none', fontWeight: 'bold', py: 2 }} />
          <Tab label="Review Store Orders" sx={{ textTransform: 'none', fontWeight: 'bold', py: 2 }} />
        </Tabs>
      </Paper>

      {/* TAB 0: KPIs & Stat Cards */}
      {activeTab === 0 && (
        <Box id="kpi_tab_container">
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr' }, gap: 4 }}>
            {/* KPI 1 : Revenue */}
            <Box id="kpi_card_revenue">
              <Paper sx={{ p: 4, borderRadius: 4, border: '1px solid #eaeaea', boxShadow: 'none' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                  <Typography variant="subtitle2" color="text.secondary" sx={{ fontWeight: 'bold' }}>
                    TOTAL STORE REVENUE
                  </Typography>
                  <Box sx={{ bgcolor: 'success.light', p: 1, borderRadius: '50%', color: 'success.main' }}>
                    <DollarSign size={20} />
                  </Box>
                </Box>
                <Typography id="kpi_val_revenue" variant="h3" color="success.main" sx={{ fontWeight: 950 }}>
                  ${totalRevenue.toFixed(2)}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Settled from {totalOrdersCount} paid transactions
                </Typography>
              </Paper>
            </Box>

            {/* KPI 2 : Placed Orders */}
            <Box id="kpi_card_orders">
              <Paper sx={{ p: 4, borderRadius: 4, border: '1px solid #eaeaea', boxShadow: 'none' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                  <Typography variant="subtitle2" color="text.secondary" sx={{ fontWeight: 'bold' }}>
                    VOLUME STORE ORDERS
                  </Typography>
                  <Box sx={{ bgcolor: 'primary.light', p: 1, borderRadius: '50%', color: 'primary.main' }}>
                    <ShoppingBag size={20} />
                  </Box>
                </Box>
                <Typography id="kpi_val_orders_count" variant="h3" color="primary.main" sx={{ fontWeight: 950 }}>
                  {totalOrdersCount}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Complete checkout pipelines validated
                </Typography>
              </Paper>
            </Box>

            {/* KPI 3 : Product Inventory */}
            <Box id="kpi_card_inventory">
              <Paper sx={{ p: 4, borderRadius: 4, border: '1px solid #eaeaea', boxShadow: 'none' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                  <Typography variant="subtitle2" color="text.secondary" sx={{ fontWeight: 'bold' }}>
                    DYNAMIC CATALOG ITEMS
                  </Typography>
                  <Box sx={{ bgcolor: '#eff6ff', p: 1, borderRadius: '50%', color: '#2563eb' }}>
                    <Package size={20} />
                  </Box>
                </Box>
                <Typography id="kpi_val_inventory_count" variant="h3" color="text.primary" sx={{ fontWeight: 950 }}>
                  {productsCount}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Available in store collections
                </Typography>
              </Paper>
            </Box>
          </Box>

          {/* Prompt guide explaining offline fallback */}
          <Paper sx={{ p: 4, mt: 4, borderRadius: 4, bgcolor: '#f8fafc', border: '1px solid #cbd5e1' }}>
            <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 'bold' }}>
              Administrative Notice
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2, lineHeight: 1.6 }}>
              This environment allows editing other merchandise values easily. These updates persist immediately to LocalStorage or Cloud Firestore depending on the configuration setup.
            </Typography>
            <Typography variant="caption" color="primary.main" sx={{ fontWeight: 'bold' }}>
              Note: Test purchases made inside the "Stripe Checkout" interface will automatically compute live inside this Metrics board.
            </Typography>
          </Paper>
        </Box>
      )}

      {/* TAB 1: Products Inventory List and Add dialog */}
      {activeTab === 1 && (
        <Box id="products_tab_container">
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>Curated Catalog Offerings</Typography>
            <Button
              id="admin_add_prod_trigger_btn"
              variant="contained"
              startIcon={<Plus size={16} />}
              onClick={handleOpenAddDialog}
              sx={{ borderRadius: 3, textTransform: 'none', fontWeight: 'bold' }}
            >
              Add New Product
            </Button>
          </Box>

          <TableContainer component={Paper} sx={{ borderRadius: 4, border: '1px solid #e2e8f0', boxShadow: 'none' }}>
            <Table>
              <TableHead sx={{ bgcolor: '#f8fafc' }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 'bold' }}>Product Details</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Category</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }} align="right">Price</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }} align="center">Stock Level</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }} align="center">Featured</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }} align="center">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {products.map((p) => (
                  <TableRow key={p.id}>
                    <TableCell>
                      <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                        <Avatar src={p.image} variant="rounded" sx={{ width: 48, height: 48 }} />
                        <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                          {p.name}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>{p.category}</TableCell>
                    <TableCell align="right" style={{ fontWeight: 'bold' }}>
                      ${p.price.toFixed(2)}
                    </TableCell>
                    <TableCell align="center">
                      <Chip
                        label={p.countInStock > 0 ? `${p.countInStock} units` : 'Out of Stock'}
                        size="small"
                        color={p.countInStock > 5 ? 'success' : p.countInStock > 0 ? 'warning' : 'error'}
                        variant="outlined"
                        sx={{ fontWeight: 'bold' }}
                      />
                    </TableCell>
                    <TableCell align="center">
                      <Chip
                        label={p.isFeatured ? 'YES' : 'NO'}
                        size="small"
                        color={p.isFeatured ? 'primary' : 'default'}
                        sx={{ fontWeight: 'bold', fontSize: '0.65rem' }}
                      />
                    </TableCell>
                    <TableCell align="center">
                      <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
                        <IconButton
                          id={`admin_edit_prod_btn_${p.id}`}
                          aria-label="Edit item"
                          size="small"
                          color="primary"
                          onClick={() => handleOpenEditDialog(p)}
                        >
                          <Edit size={16} />
                        </IconButton>
                        <IconButton
                          id={`admin_delete_prod_btn_${p.id}`}
                          aria-label="Delete item"
                          size="small"
                          color="error"
                          onClick={() => handleDeleteProductClick(p.id, p.name)}
                        >
                          <Trash2 size={16} />
                        </IconButton>
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
      )}

      {/* TAB 2: Manage Orders statuses */}
      {activeTab === 2 && (
        <Box id="orders_tab_container">
          <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 3 }}>Submitted Purchase Logs</Typography>

          <TableContainer component={Paper} sx={{ borderRadius: 4, border: '1px solid #e2e8f0', boxShadow: 'none' }}>
            <Table>
              <TableHead sx={{ bgcolor: '#f8fafc' }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 'bold' }}>Order ID</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Recipient Name</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Date Ordered</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }} align="right">Amount</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }} align="center">Status</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }} align="center">Modify Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {orders.map((o) => {
                  const statusStyle = setStatusStyle(o.status);
                  return (
                    <TableRow key={o.id}>
                      <TableCell sx={{ fontFamily: 'monospace', fontWeight: 'bold' }}>{o.id}</TableCell>
                      <TableCell>{o.shippingAddress.fullName}</TableCell>
                      <TableCell>{new Date(o.orderDate).toLocaleDateString()}</TableCell>
                      <TableCell align="right" style={{ fontWeight: 'bold', color: '#16a34a' }}>
                        ${o.totalAmount.toFixed(2)}
                      </TableCell>
                      <TableCell align="center">
                        <Chip
                          id={`ord_status_chip_${o.id}`}
                          label={o.status.toUpperCase()}
                          size="small"
                          sx={{
                            bgcolor: statusStyle.bgcolor,
                            color: statusStyle.color,
                            fontWeight: 'bold',
                            border: statusStyle.border,
                            fontSize: '0.7rem'
                          }}
                        />
                      </TableCell>
                      <TableCell align="center">
                        <FormControl id={`ord_status_form_${o.id}`} size="small" sx={{ minWidth: 120 }}>
                          <Select
                            id={`ord_status_sel_${o.id}`}
                            value={o.status}
                            onChange={(e) => handleOrderStatusChange(o.id, e.target.value as Order['status'])}
                            sx={{ borderRadius: 2, fontSize: '0.8rem' }}
                          >
                            <MenuItem value="Pending">Pending</MenuItem>
                            <MenuItem value="Paid">Paid</MenuItem>
                            <MenuItem value="Shipped">Shipped</MenuItem>
                            <MenuItem value="Delivered">Delivered</MenuItem>
                            <MenuItem value="Cancelled">Cancelled</MenuItem>
                          </Select>
                        </FormControl>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
      )}

      {/* Add / Edit Product Modal Dialog */}
      <Dialog
        id="admin_product_dialog"
        open={productDialog.open}
        onClose={handleCloseDialog}
        fullWidth
        maxWidth="sm"
        slotProps={{ paper: { sx: { borderRadius: 4, p: 2 } } }}
      >
        <DialogTitle sx={{ fontWeight: 'black', pb: 1 }}>
          {productDialog.mode === 'add' ? 'Create New Catalog Item' : 'Edit Catalog Details'}
        </DialogTitle>
        <Box component="form" onSubmit={handleProductSubmit}>
          <DialogContent>
            {/* Box-based type-safe CSS Grid replacing legacy MUI Grid */}
            <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 3 }}>
              <Box sx={{ gridColumn: 'span 12' }}>
                <TextField
                  id="dialog_p_name"
                  label="Product Listing Title"
                  required
                  fullWidth
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                />
              </Box>
              <Box sx={{ gridColumn: 'span 12' }}>
                <TextField
                  id="dialog_p_desc"
                  label="Detailed Product Description"
                  required
                  fullWidth
                  multiline
                  rows={3}
                  value={formDesc}
                  onChange={(e) => setFormDesc(e.target.value)}
                />
              </Box>
              <Box sx={{ gridColumn: { xs: 'span 12', sm: 'span 6' } }}>
                <FormControl fullWidth required>
                  <InputLabel id="category-sel-label">Category</InputLabel>
                  <Select
                    labelId="category-sel-label"
                    id="dialog_p_category"
                    value={formCategory}
                    label="Category"
                    onChange={(e) => setFormCategory(e.target.value)}
                  >
                    {CATEGORIES.filter(c => c !== 'All').map((cat) => (
                      <MenuItem key={cat} value={cat}>{cat}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Box>
              <Box sx={{ gridColumn: { xs: 'span 12', sm: 'span 6' } }}>
                <TextField
                  id="dialog_p_price"
                  label="Display Price ($USD)"
                  type="number"
                  required
                  fullWidth
                  value={formPrice}
                  onChange={(e) => setFormPrice(e.target.value)}
                />
              </Box>
              <Box sx={{ gridColumn: { xs: 'span 12', sm: 'span 6' } }}>
                <TextField
                  id="dialog_p_image"
                  label="Image Vector Unsplash URL"
                  required
                  fullWidth
                  value={formImage}
                  onChange={(e) => setFormImage(e.target.value)}
                />
              </Box>
              <Box sx={{ gridColumn: { xs: 'span 12', sm: 'span 6' } }}>
                <TextField
                  id="dialog_p_stock"
                  label="Units in Inventory"
                  type="number"
                  required
                  fullWidth
                  value={formStock}
                  onChange={(e) => setFormStock(e.target.value)}
                />
              </Box>
              <Box sx={{ gridColumn: 'span 12' }}>
                <FormControlLabel
                  control={
                    <Checkbox
                      id="dialog_p_featured"
                      checked={formFeatured}
                      onChange={(e) => setFormFeatured(e.target.checked)}
                      color="primary"
                    />
                  }
                  label="Highlight in Home Page Featured Slider"
                />
              </Box>
            </Box>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2 }}>
            <Button id="dialog_p_cancel" onClick={handleCloseDialog} color="inherit" sx={{ textTransform: 'none' }}>
              Cancel
            </Button>
            <Button id="dialog_p_save" type="submit" variant="contained" sx={{ textTransform: 'none', fontWeight: 'bold', px: 3, borderRadius: 2 }}>
              {productDialog.mode === 'add' ? 'Publish Item' : 'Apply Updates'}
            </Button>
          </DialogActions>
        </Box>
      </Dialog>
    </Container>
  );
};
