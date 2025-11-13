// pages/CartPage.js
import React from 'react';
import {
  Container,
  Paper,
  Typography,
  Button,
  IconButton,
  Box,
  Divider,
  Grid,
} from '@mui/material';
import { ShoppingCart, Remove, Add, Delete } from '@mui/icons-material';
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
  emptyCart: {
    textAlign: 'center',
    padding: theme.spacing(8),
  },
  emptyCartIcon: {
    fontSize: 80,
    color: theme.palette.grey[400],
    marginBottom: theme.spacing(2),
  },
  cartItem: {
    padding: theme.spacing(2),
    marginBottom: theme.spacing(2),
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(2),
  },
  productImage: {
    width: 80,
    height: 80,
    objectFit: 'contain',
  },
  productInfo: {
    flex: 1,
  },
  productTitle: {
    fontWeight: 'bold',
    marginBottom: theme.spacing(0.5),
  },
  productCategory: {
    color: theme.palette.text.secondary,
    fontSize: '0.875rem',
  },
  productPrice: {
    color: theme.palette.primary.main,
    fontWeight: 'bold',
    marginTop: theme.spacing(0.5),
  },
  quantityControl: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1),
  },
  quantityButton: {
    padding: theme.spacing(0.5),
  },
  quantityText: {
    minWidth: 40,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  itemTotal: {
    fontWeight: 'bold',
    fontSize: '1.1rem',
    minWidth: 100,
    textAlign: 'right',
  },
  deleteButton: {
    color: theme.palette.error.main,
  },
  summaryCard: {
    padding: theme.spacing(3),
    marginTop: theme.spacing(3),
  },
  summaryRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: theme.spacing(2),
  },
  totalRow: {
    marginTop: theme.spacing(2),
    paddingTop: theme.spacing(2),
    borderTop: `1px solid ${theme.palette.divider}`,
  },
  totalAmount: {
    color: theme.palette.primary.main,
    fontSize: '1.5rem',
    fontWeight: 'bold',
  },
  checkoutButton: {
    marginTop: theme.spacing(2),
    padding: theme.spacing(1.5),
    fontSize: '1rem',
    fontWeight: 'bold',
  },
}));

const CartPage = ({ cartItems = [], onUpdateQuantity, onRemove, onCheckout }) => {
  const classes = useStyles();
  
  // Handle edge cases for cart items
  const validCartItems = Array.isArray(cartItems) ? cartItems.filter(item => item && item.title) : [];
  
  // Calculate total with validation for price and quantity
  const total = validCartItems.reduce((sum, item) => {
    const price = Number(item?.price) || 0;
    const quantity = Number(item?.quantity) || 0;
    return sum + (price * quantity);
  }, 0);

  if (validCartItems.length === 0) {
    return (
      <Container maxWidth="lg" className={classes.container}>
        <Paper className={classes.emptyCart} elevation={2}>
          <ShoppingCart className={classes.emptyCartIcon} />
          <Typography variant="h5" gutterBottom style={{ fontWeight: 'bold' }}>
            Your cart is empty
          </Typography>
          <Typography variant="body1" color="textSecondary">
            Add some products to get started!
          </Typography>
        </Paper>
      </Container>
    );
  }

  const handleUpdateQuantity = (id, quantity) => {
    if (quantity === 0) {
      onRemove(id);
    } else {
      onUpdateQuantity(id, quantity);
    }
  };

  const handleImageError = (e) => {
    e.target.src = 'placeholder.jpg';
  };

  return (
    <Container maxWidth="lg" className={classes.container}>
      <Typography variant="h4" className={classes.pageTitle}>
        Shopping Cart ({validCartItems.length} items)
      </Typography>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '2fr 1fr' }, gap: 3 }}>
        <Box>
          {validCartItems.map((item) => (
            <Paper key={item?.id ?? Math.random()} className={classes.cartItem} elevation={2}>
              <img 
                src={item?.image || 'placeholder.jpg'} 
                alt={item?.title || 'Product'} 
                className={classes.productImage}
                onError={handleImageError}
              />
              <Box className={classes.productInfo}>
                <Typography className={classes.productTitle}>{item.title}</Typography>
                <Typography className={classes.productCategory}>{item.category}</Typography>
                <Typography className={classes.productPrice}>${item.price}</Typography>
              </Box>
              <Box className={classes.quantityControl}>
                <IconButton
                  size="small"
                  onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                  className={classes.quantityButton}
                >
                  <Remove />
                </IconButton>
                <Typography className={classes.quantityText}>{item.quantity}</Typography>
                <IconButton
                  size="small"
                  onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                  className={classes.quantityButton}
                >
                  <Add />
                </IconButton>
              </Box>
              <Typography className={classes.itemTotal}>
                ${(item.price * item.quantity).toFixed(2)}
              </Typography>
              <IconButton
                onClick={() => onRemove(item.id)}
                className={classes.deleteButton}
              >
                <Delete />
              </IconButton>
            </Paper>
          ))}
        </Box>

        <Box>
          <Paper className={classes.summaryCard} elevation={3}>
            <Typography variant="h6" gutterBottom style={{ fontWeight: 'bold' }}>
              Order Summary
            </Typography>
            <Divider style={{ margin: '16px 0' }} />
            <Box className={classes.summaryRow}>
              <Typography>Subtotal:</Typography>
              <Typography>${total.toFixed(2)}</Typography>
            </Box>
            <Box className={classes.summaryRow}>
              <Typography>Shipping:</Typography>
              <Typography style={{ color: '#4caf50' }}>Free</Typography>
            </Box>
            <Box className={`${classes.summaryRow} ${classes.totalRow}`}>
              <Typography variant="h6" style={{ fontWeight: 'bold' }}>
                Total:
              </Typography>
              <Typography className={classes.totalAmount}>
                ${total.toFixed(2)}
              </Typography>
            </Box>
            <Button
              variant="contained"
              color="primary"
              fullWidth
              onClick={onCheckout}
              className={classes.checkoutButton}
            >
              Proceed to Checkout
            </Button>
          </Paper>
        </Box>
      </Box>
    </Container>
  );
};

export default CartPage;