// pages/ProductsPage.js
import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Button,
  TextField,
  MenuItem,
  Paper,
  Box,
  CircularProgress,
  Chip,
} from '@mui/material';
import { Search, FilterList, Star } from '@mui/icons-material';
import { makeStyles } from '@mui/styles';

const useStyles = makeStyles((theme) => ({
  container: {
    paddingTop: theme.spacing(4),
    paddingBottom: theme.spacing(4),
  },
  pageTitle: {
    fontWeight: 'bold',
    marginBottom: theme.spacing(3),
  },
  filterBar: {
    padding: theme.spacing(2),
    marginBottom: theme.spacing(3),
  },
  filterSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(2),
    [theme.breakpoints.up('md')]: {
      flexDirection: 'row',
      alignItems: 'center',
    },
  },
  searchField: {
    flex: 1,
  },
  selectField: {
    minWidth: 200,
  },
  resultsCount: {
    color: theme.palette.text.secondary,
    marginBottom: theme.spacing(2),
  },
  loadingContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 300,
    gap: theme.spacing(2),
  },
  productCard: {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    transition: 'all 0.3s ease',
    '&:hover': {
      transform: 'translateY(-8px)',
      boxShadow: theme.shadows[8],
    },
  },
  cardMedia: {
    height: 250,
    objectFit: 'contain',
    padding: theme.spacing(2),
    backgroundColor: '#fff',
  },
  cardContent: {
    flexGrow: 1,
  },
  categoryChip: {
    marginBottom: theme.spacing(1),
  },
  productTitle: {
    fontWeight: 'bold',
    marginBottom: theme.spacing(1),
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
  },
  productDescription: {
    color: theme.palette.text.secondary,
    marginBottom: theme.spacing(2),
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
  },
  priceSection: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing(2),
  },
  price: {
    color: theme.palette.primary.main,
    fontWeight: 'bold',
    fontSize: '1.5rem',
  },
  rating: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(0.5),
  },
  starIcon: {
    color: '#ffc107',
    fontSize: 18,
  },
  addToCartButton: {
    width: '100%',
  },
  noResults: {
    textAlign: 'center',
    padding: theme.spacing(6),
  },
}));

const ProductsPage = ({ products, loading, onAddToCart }) => {
  const classes = useStyles();
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('default');

  useEffect(() => {
    let result = [...products];

    if (selectedCategory !== 'all') {
      result = result.filter((p) => p.category === selectedCategory);
    }

    if (searchTerm) {
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0));
        break;
      default:
        break;
    }

    setFilteredProducts(result);
  }, [products, selectedCategory, searchTerm, sortBy]);

  const categories = ['all', ...new Set(products.map((p) => p.category))];

  if (loading) {
    return (
      <Container maxWidth="lg" className={classes.container}>
        <Box className={classes.loadingContainer}>
          <CircularProgress size={60} />
          <Typography variant="h6" color="textSecondary">
            Loading products from FakeStore API...
          </Typography>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" className={classes.container}>
      <Typography variant="h4" className={classes.pageTitle}>
        All Products
      </Typography>

      <Paper className={classes.filterBar} elevation={2}>
        <Box className={classes.filterSection}>
          <TextField
            variant="outlined"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={classes.searchField}
            InputProps={{
              startAdornment: <Search style={{ marginRight: 8, color: '#888' }} />,
            }}
          />

          <TextField
            select
            variant="outlined"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className={classes.selectField}
            InputProps={{
              startAdornment: <FilterList style={{ marginRight: 8, color: '#888' }} />,
            }}
          >
            {categories.map((cat) => (
              <MenuItem key={cat} value={cat}>
                {cat === 'all' ? 'All Categories' : cat.charAt(0).toUpperCase() + cat.slice(1)}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            select
            variant="outlined"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className={classes.selectField}
          >
            <MenuItem value="default">Sort By</MenuItem>
            <MenuItem value="price-low">Price: Low to High</MenuItem>
            <MenuItem value="price-high">Price: High to Low</MenuItem>
            <MenuItem value="rating">Highest Rated</MenuItem>
          </TextField>
        </Box>
      </Paper>

      <Typography variant="body2" className={classes.resultsCount}>
        Showing {filteredProducts.length} of {products.length} products
      </Typography>

      {filteredProducts.length === 0 ? (
        <Paper className={classes.noResults} elevation={2}>
          <Typography variant="h6" gutterBottom>
            No products found
          </Typography>
          <Typography variant="body2" color="textSecondary">
            Try adjusting your search or filters
          </Typography>
        </Paper>
      ) : (
        <Grid container>
          {filteredProducts.map((product) => (
            <Grid key={product.id} item xs={12} sm={6} md={4} lg={3} sx={{ padding: 1.5 }}>
              <Card className={classes.productCard}>
                <CardMedia
                  component="img"
                  image={product.image}
                  alt={product.title}
                  className={classes.cardMedia}
                />
                <CardContent className={classes.cardContent}>
                  <Chip
                    label={product.category}
                    size="small"
                    color="primary"
                    className={classes.categoryChip}
                  />
                  <Typography variant="h6" className={classes.productTitle}>
                    {product.title}
                  </Typography>
                  <Typography variant="body2" className={classes.productDescription}>
                    {product.description}
                  </Typography>
                  <Box className={classes.priceSection}>
                    <Typography className={classes.price}>${product.price}</Typography>
                    <Box className={classes.rating}>
                      <Star className={classes.starIcon} />
                      <Typography variant="body2">
                        {product.rating?.rate || 'N/A'}
                      </Typography>
                      <Typography variant="caption" color="textSecondary">
                        ({product.rating?.count || 0})
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
                <CardActions>
                  <Button
                    variant="contained"
                    color="primary"
                    fullWidth
                    onClick={() => onAddToCart(product)}
                    className={classes.addToCartButton}
                  >
                    Add to Cart
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
};

export default ProductsPage;