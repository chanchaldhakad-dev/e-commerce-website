import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { CATEGORIES } from '../data/mockProducts';
import {
  Box,
  Container,
  Typography,
  Card,
  CardMedia,
  CardContent,
  Rating,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Slider,
  Divider,
  Chip,
  Drawer,
  Alert
} from '@mui/material';
import { Filter, ShoppingCart, RotateCcw } from 'lucide-react';

export const ProductListing: React.FC = () => {
  const { products, addToCart, searchQuery, setSearchQuery } = useShop();
  const [searchParams, setSearchParams] = useSearchParams();

  // Filter & Sorting state
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [maxPrice, setMaxPrice] = useState<number>(350);
  const [sortBy, setSortBy] = useState<string>('popularity');
  const [mobileFilterOpen, setMobileFilterOpen] = useState<boolean>(false);

  // Monitor Query Params (e.g., from home page banner triggers)
  useEffect(() => {
    const catParam = searchParams.get('category');
    if (catParam && CATEGORIES.includes(catParam)) {
      setSelectedCategory(catParam);
    } else {
      setSelectedCategory('All');
    }
  }, [searchParams]);

  const handleCategorySelection = (cat: string) => {
    setSelectedCategory(cat);
    setSearchParams(cat === 'All' ? {} : { category: cat });
  };

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setMaxPrice(350);
    setSortBy('popularity');
    setSearchParams({});
    setSearchQuery('');
  };

  // Filter Logic
  const filteredProducts = products
    .filter((product) => {
      const matchCategory = selectedCategory === 'All' || product.category === selectedCategory;
      const matchPrice = product.price <= maxPrice;
      const matchSearch =
        !searchQuery ||
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCategory && matchPrice && matchSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'price-low-high') return a.price - b.price;
      if (sortBy === 'price-high-low') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      // popularity is the default
      return b.numReviews - a.numReviews;
    });

  const sidebarContent = (
    <Box id="sidebar_filter_panel">
      {/* Category selector */}
      <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 'bold' }}>
        Product Categories
      </Typography>
      <List id="category_list_container" sx={{ p: 0, mb: 4 }}>
        {CATEGORIES.map((cat) => (
          <ListItem key={cat} disablePadding sx={{ mb: 0.5 }}>
            <ListItemButton
              id={`listing_cat_btn_${cat.replace(/\s+/g, '')}`}
              selected={selectedCategory === cat}
              onClick={() => handleCategorySelection(cat)}
              sx={{
                borderRadius: 2,
                py: 1,
                '&.Mui-selected': {
                  bgcolor: 'primary.light',
                  color: 'primary.main',
                  fontWeight: 'bold',
                  '&:hover': { bgcolor: 'primary.light' }
                }
              }}
            >
              <ListItemText>
                <Typography sx={{ fontSize: '0.9rem', fontWeight: selectedCategory === cat ? 'bold' : 'normal' }}>
                  {cat}
                </Typography>
              </ListItemText>
            </ListItemButton>
          </ListItem>
        ))}
      </List>

      <Divider sx={{ my: 3 }} />

      {/* Price Slider */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="subtitle1" sx={{ mb: 1.5, fontWeight: 'bold' }}>
          Budget Max Price
        </Typography>
        <Typography variant="h6" color="primary.main" sx={{ mb: 2, fontWeight: 800 }}>
          ${maxPrice.toFixed(2)}
        </Typography>
        <Slider
          id="listing_price_slider"
          value={maxPrice}
          min={30}
          max={350}
          step={10}
          onChange={(_, val) => setMaxPrice(val as number)}
          valueLabelDisplay="auto"
          valueLabelFormat={(v) => `$${v}`}
        />
        <Box sx={{ display: 'flex', justifyContent: 'space-between', color: 'text.secondary', mt: 1 }}>
          <Typography variant="caption">$30</Typography>
          <Typography variant="caption">$350</Typography>
        </Box>
      </Box>

      <Divider sx={{ my: 3 }} />

      {/* Reset Operations */}
      <Button
        id="listing_reset_all_btn"
        fullWidth
        variant="outlined"
        startIcon={<RotateCcw size={16} />}
        onClick={handleResetFilters}
        sx={{ textTransform: 'none', py: 1.2, borderRadius: 3, fontWeight: 'bold' }}
      >
        Clear All Filters
      </Button>
    </Box>
  );

  return (
    <Container id="product_listing_view" maxWidth="lg" sx={{ py: 6 }}>
      {/* Search status summary if searching */}
      {searchQuery && (
        <Alert id="search_query_alert" severity="info" sx={{ mb: 4, borderRadius: 3 }}>
          Showing search results for "<strong>{searchQuery}</strong>".{' '}
          <Button onClick={() => setSearchQuery('')} variant="text" size="small" sx={{ ml: 1, p: 0, textTransform: 'none', fontWeight: 'bold' }}>
            Clear Search
          </Button>
        </Alert>
      )}

      {/* Main Grid containing filters + listings */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '280px 1fr' },
          gap: 4
        }}
      >
        {/* Desktop Sidebar */}
        <Box id="listing_desktop_sidebar" sx={{ display: { xs: 'none', md: 'block' } }}>
          <Box sx={{ position: 'sticky', top: '100px', p: 3, bgcolor: '#f8fafc', borderRadius: 4, border: '1px solid #e2e8f0' }}>
            {sidebarContent}
          </Box>
        </Box>

        {/* Dynamic products list */}
        <Box id="listing_main_grid">
          {/* Controls Bar */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4, flexWrap: 'wrap', gap: 2 }}>
            <Box>
              <Typography variant="h4" component="h1" sx={{ fontWeight: 900, letterSpacing: '-1px' }}>
                {selectedCategory} Products
              </Typography>
              <Typography variant="body2" color="text.secondary">
                We found <strong>{filteredProducts.length}</strong> matching products.
              </Typography>
            </Box>

            <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
              {/* Mobile Filter Trigger Button */}
              <Button
                id="listing_mobile_filter_btn"
                variant="outlined"
                color="inherit"
                onClick={() => setMobileFilterOpen(true)}
                startIcon={<Filter size={16} />}
                sx={{ display: { md: 'none' }, borderRadius: 3, textTransform: 'none' }}
              >
                Filters
              </Button>

              {/* Sorting Selection control */}
              <FormControl id="sort_by_form_control" size="small" sx={{ minWidth: 160 }}>
                <InputLabel id="sort-select-label">Sort By</InputLabel>
                <Select
                  labelId="sort-select-label"
                  id="listing_sort_selector"
                  value={sortBy}
                  label="Sort By"
                  onChange={(e) => setSortBy(e.target.value)}
                  sx={{ borderRadius: 3 }}
                >
                  <MenuItem value="popularity">Most Popular</MenuItem>
                  <MenuItem value="price-low-high">Price: Low to High</MenuItem>
                  <MenuItem value="price-high-low">Price: High to Low</MenuItem>
                  <MenuItem value="rating">Top Rated</MenuItem>
                </Select>
              </FormControl>
            </Box>
          </Box>

          {/* Product Cards Layout Grid */}
          {filteredProducts.length > 0 ? (
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: {
                  xs: '1fr',
                  sm: 'repeat(2, 1fr)',
                  md: 'repeat(3, 1fr)'
                },
                gap: 3
              }}
            >
              {filteredProducts.map((p) => (
                <Card
                  key={p.id}
                  id={`catalog_product_card_${p.id}`}
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    borderRadius: 4,
                    border: '1px solid #e2e8f0',
                    boxShadow: 'none',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    overflow: 'hidden',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: '0 12px 24px rgba(15, 23, 42, 0.08)',
                      borderColor: '#cbd5e1',
                      '& img': {
                        transform: 'scale(1.05)'
                      }
                    }
                  }}
                >
                  <Box sx={{ overflow: 'hidden', height: '220px', position: 'relative' }}>
                    <CardMedia
                      id={`catalog_img_${p.id}`}
                      component="img"
                      image={p.image}
                      alt={p.name}
                      sx={{
                        height: '100%',
                        width: '100%',
                        objectFit: 'cover',
                        transition: 'transform 0.4s ease-in-out'
                      }}
                    />
                  </Box>
                  <CardContent sx={{ p: 2.5, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                    <Typography id={`catalog_category_${p.id}`} variant="caption" color="primary.main" sx={{ textTransform: 'uppercase', fontWeight: 800, letterSpacing: '0.8px', display: 'inline-block', mb: 1, fontSize: '0.7rem' }}>
                      {p.category}
                    </Typography>
                    <Typography
                      id={`catalog_name_${p.id}`}
                      variant="subtitle1"
                      component={Link}
                      to={`/product/${p.id}`}
                      sx={{
                        fontWeight: 'bold',
                        color: 'text.primary',
                        textDecoration: 'none',
                        lineHeight: 1.3,
                        mb: 1,
                        height: '2.6rem',
                        overflow: 'hidden',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        '&:hover': { color: 'primary.main' }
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
                      <Typography id={`catalog_price_${p.id}`} variant="h6" sx={{ fontWeight: 950, color: '#0f172a' }}>
                        ${p.price.toFixed(2)}
                      </Typography>
                      {p.countInStock > 0 ? (
                        <Button
                          id={`add_catalog_btn_${p.id}`}
                          variant="contained"
                          size="small"
                          onClick={() => addToCart(p, 1)}
                          startIcon={<ShoppingCart size={13} />}
                          sx={{
                            textTransform: 'none',
                            fontWeight: 'bold',
                            borderRadius: '24px',
                            px: 2,
                            py: 0.75,
                            fontSize: '0.75rem',
                            boxShadow: 'none',
                            '&:hover': {
                              boxShadow: '0 4px 12px rgba(59, 130, 246, 0.25)'
                            }
                          }}
                        >
                          Add to Cart
                        </Button>
                      ) : (
                        <Chip label="Out of Stock" size="small" color="error" variant="outlined" sx={{ borderRadius: 2 }} />
                      )}
                    </Box>
                  </CardContent>
                </Card>
              ))}
            </Box>
          ) : (
            <Box sx={{ p: 8, textAlign: 'center', bgcolor: '#f8fafc', borderRadius: 6, border: '1px dashed #cbd5e1' }}>
              <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold' }}>
                No products match your parameters
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Try checking spelling, clearing search text, or expanding filters.
              </Typography>
              <Button id="catalog_retry_btn" variant="contained" onClick={handleResetFilters} sx={{ borderRadius: 3, textTransform: 'none' }}>
                Reset Filters
              </Button>
            </Box>
          )}
        </Box>
      </Box>

      {/* Mobile Drawer Filter Panel */}
      <Drawer
        id="listing_mobile_drawer"
        anchor="left"
        open={mobileFilterOpen}
        onClose={() => setMobileFilterOpen(false)}
        slotProps={{
          paper: { sx: { width: 280, p: 3 } }
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 3 }}>
          Filters
        </Typography>
        {sidebarContent}
      </Drawer>
    </Container>
  );
};
