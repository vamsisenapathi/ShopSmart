// pages/OrdersPage.js
import React from 'react';
import { Container, Paper, Typography, Box, Chip, Divider } from '@mui/material';
import { LocalShipping } from '@mui/icons-material';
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
  emptyOrders: {
    textAlign: 'center',
    padding: theme.spacing(8),
  },
  emptyOrdersIcon: {
    fontSize: 80,
    color: theme.palette.grey[400],
    marginBottom: theme.spacing(2),
  },
  orderCard: {
    padding: theme.spacing(3),
    marginBottom: theme.spacing(2),
  },
  orderHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: theme.spacing(2),
  },
  orderInfo: {
    flex: 1,
  },
  orderId: {
    fontWeight: 'bold',
    fontSize: '1.1rem',
    marginBottom: theme.spacing(0.5),
  },
  orderDate: {
    fontSize: '0.875rem',
    color: theme.palette.text.secondary,
  },
  statusChip: {
    fontWeight: 'bold',
  },
  orderItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing(1.5),
  },
  orderItemLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(2),
    flex: 1,
  },
  orderItemImage: {
    width: 50,
    height: 50,
    objectFit: 'contain',
  },
  orderItemInfo: {
    flex: 1,
  },
  orderItemTitle: {
    fontWeight: 500,
    fontSize: '0.875rem',
    marginBottom: theme.spacing(0.5),
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    display: '-webkit-box',
    WebkitLineClamp: 1,
    WebkitBoxOrient: 'vertical',
  },
  orderItemQuantity: {
    fontSize: '0.75rem',
    color: theme.palette.text.secondary,
  },
  orderItemPrice: {
    fontWeight: 'bold',
  },
  orderTotal: {
    marginTop: theme.spacing(2),
    paddingTop: theme.spacing(2),
    borderTop: `1px solid ${theme.palette.divider}`,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontWeight: 'bold',
    fontSize: '1.1rem',
  },
  totalAmount: {
    color: theme.palette.primary.main,
    fontWeight: 'bold',
    fontSize: '1.3rem',
  },
}));

const OrdersPage = ({ orders }) => {
  const classes = useStyles();

  if (orders.length === 0) {
    return (
      <Container maxWidth="lg" className={classes.container}>
        <Paper className={classes.emptyOrders} elevation={2}>
          <LocalShipping className={classes.emptyOrdersIcon} />
          <Typography variant="h5" gutterBottom style={{ fontWeight: 'bold' }}>
            No orders yet
          </Typography>
          <Typography variant="body1" color="textSecondary">
            Your order history will appear here
          </Typography>
        </Paper>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" className={classes.container}>
      <Typography variant="h4" className={classes.pageTitle}>
        My Orders
      </Typography>

      {orders.map((order, idx) => (
        <Paper key={idx} className={classes.orderCard} elevation={3}>
          <Box className={classes.orderHeader}>
            <Box className={classes.orderInfo}>
              <Typography className={classes.orderId}>Order #{order.orderId}</Typography>
              <Typography className={classes.orderDate}>
                {new Date(order.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </Typography>
            </Box>
            <Chip
              label="✓ Completed"
              color="primary"
              className={classes.statusChip}
              style={{ backgroundColor: '#4caf50' }}
            />
          </Box>

          <Divider />

          <Box style={{ marginTop: 16 }}>
            {order.items.map((item) => (
              <Box key={item.id} className={classes.orderItem}>
                <Box className={classes.orderItemLeft}>
                  <img
                    src={item.image}
                    alt={item.title}
                    className={classes.orderItemImage}
                  />
                  <Box className={classes.orderItemInfo}>
                    <Typography className={classes.orderItemTitle}>{item.title}</Typography>
                    <Typography className={classes.orderItemQuantity}>
                      Qty: {item.quantity}
                    </Typography>
                  </Box>
                </Box>
                <Typography className={classes.orderItemPrice}>
                  ${(item.price * item.quantity).toFixed(2)}
                </Typography>
              </Box>
            ))}
          </Box>

          <Box className={classes.orderTotal}>
            <Typography className={classes.totalLabel}>Total:</Typography>
            <Typography className={classes.totalAmount}>
              ${order.total.toFixed(2)}
            </Typography>
          </Box>
        </Paper>
      ))}
    </Container>
  );
};

export default OrdersPage;