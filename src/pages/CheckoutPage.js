// pages/CheckoutPage.js
import React, { useState } from 'react';
import {
  Container,
  Grid,
  Paper,
  Typography,
  TextField,
  Button,
  Box,
  Divider,
  CircularProgress,
} from '@mui/material';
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
  paper: {
    padding: theme.spacing(3),
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: theme.spacing(2),
  },
  formField: {
    marginBottom: theme.spacing(2),
  },
  orderItem: {
    display: 'flex',
    gap: theme.spacing(2),
    paddingBottom: theme.spacing(2),
    marginBottom: theme.spacing(2),
    borderBottom: `1px solid ${theme.palette.divider}`,
  },
  orderItemImage: {
    width: 60,
    height: 60,
    objectFit: 'contain',
  },
  orderItemInfo: {
    flex: 1,
  },
  orderItemTitle: {
    fontSize: '0.875rem',
    fontWeight: 500,
    marginBottom: theme.spacing(0.5),
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
  },
  orderItemQuantity: {
    fontSize: '0.75rem',
    color: theme.palette.text.secondary,
  },
  orderItemPrice: {
    fontWeight: 'bold',
  },
  orderSummary: {
    maxHeight: 400,
    overflowY: 'auto',
    marginBottom: theme.spacing(2),
  },
  summaryRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: theme.spacing(1),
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
  submitButton: {
    marginTop: theme.spacing(2),
    padding: theme.spacing(1.5),
    fontSize: '1rem',
    fontWeight: 'bold',
  },
}));

const CheckoutPage = ({ cartItems, onSubmit, loading }) => {
  const classes = useStyles();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    zip: '',
    cardNumber: '',
    cvv: '',
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.match(/^\S+@\S+\.\S+$/)) newErrors.email = 'Valid email is required';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.zip.match(/^\d{5,6}$/)) newErrors.zip = 'Valid ZIP code is required';
    if (!formData.cardNumber.match(/^\d{16}$/)) newErrors.cardNumber = '16-digit card number required';
    if (!formData.cvv.match(/^\d{3,4}$/)) newErrors.cvv = 'Valid CVV required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  const handleChange = (field) => (e) => {
    setFormData({ ...formData, [field]: e.target.value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: '' });
    }
  };

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <Container maxWidth="lg" className={classes.container}>
      <Typography variant="h4" className={classes.pageTitle}>
        Checkout
      </Typography>

      <Grid container spacing={3}>
        <Grid sx={{ width: { xs: '100%', md: '50%' } }}>
          <Paper className={classes.paper} elevation={3}>
            <Typography variant="h6" className={classes.sectionTitle}>
              Order Summary
            </Typography>
            <Box className={classes.orderSummary}>
              {cartItems.map((item) => (
                <Box key={item.id} className={classes.orderItem}>
                  <img
                    src={item.image}
                    alt={item.title}
                    className={classes.orderItemImage}
                  />
                  <Box className={classes.orderItemInfo}>
                    <Typography className={classes.orderItemTitle}>
                      {item.title}
                    </Typography>
                    <Typography className={classes.orderItemQuantity}>
                      Qty: {item.quantity}
                    </Typography>
                  </Box>
                  <Typography className={classes.orderItemPrice}>
                    ${(item.price * item.quantity).toFixed(2)}
                  </Typography>
                </Box>
              ))}
            </Box>
            <Divider />
            <Box className={classes.summaryRow} style={{ marginTop: 16 }}>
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
          </Paper>
        </Grid>

        <Grid sx={{ width: { xs: '100%', md: '50%' } }}>
          <Paper className={classes.paper} elevation={3}>
            <Typography variant="h6" className={classes.sectionTitle}>
              Payment Details
            </Typography>
            <form onSubmit={handleSubmit}>
              <TextField
                fullWidth
                label="Full Name"
                variant="outlined"
                value={formData.name}
                onChange={handleChange('name')}
                error={!!errors.name}
                helperText={errors.name}
                className={classes.formField}
                required
              />
              <TextField
                fullWidth
                label="Email"
                type="email"
                variant="outlined"
                value={formData.email}
                onChange={handleChange('email')}
                error={!!errors.email}
                helperText={errors.email}
                className={classes.formField}
                required
              />
              <TextField
                fullWidth
                label="Address"
                variant="outlined"
                value={formData.address}
                onChange={handleChange('address')}
                error={!!errors.address}
                helperText={errors.address}
                className={classes.formField}
                required
              />
              <Grid container spacing={2}>
                <Grid flex={1} width={{ xs: '100%', sm: '50%' }} p={1}>
                  <TextField
                    fullWidth
                    label="City"
                    variant="outlined"
                    value={formData.city}
                    onChange={handleChange('city')}
                    error={!!errors.city}
                    helperText={errors.city}
                    className={classes.formField}
                    required
                  />
                </Grid>
                <Grid flex={1} width={{ xs: '100%', sm: '50%' }} p={1}>
                  <TextField
                    fullWidth
                    label="ZIP Code"
                    variant="outlined"
                    value={formData.zip}
                    onChange={handleChange('zip')}
                    error={!!errors.zip}
                    helperText={errors.zip}
                    className={classes.formField}
                    required
                  />
                </Grid>
              </Grid>
              <TextField
                fullWidth
                label="Card Number"
                variant="outlined"
                value={formData.cardNumber}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, '').slice(0, 16);
                  setFormData({ ...formData, cardNumber: value });
                }}
                error={!!errors.cardNumber}
                helperText={errors.cardNumber}
                className={classes.formField}
                placeholder="1234567890123456"
                required
              />
              <TextField
                fullWidth
                label="CVV"
                variant="outlined"
                value={formData.cvv}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, '').slice(0, 4);
                  setFormData({ ...formData, cvv: value });
                }}
                error={!!errors.cvv}
                helperText={errors.cvv}
                className={classes.formField}
                placeholder="123"
                required
              />
              <Button
                type="submit"
                variant="contained"
                color="primary"
                fullWidth
                disabled={loading}
                className={classes.submitButton}
              >
                {loading ? (
                  <>
                    <CircularProgress size={24} style={{ marginRight: 8 }} />
                    Processing...
                  </>
                ) : (
                  'Place Order'
                )}
              </Button>
            </form>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default CheckoutPage;