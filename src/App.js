// App.js
import React, { useState, useEffect, useReducer, Suspense } from 'react';
import { ThemeProvider as MuiThemeProvider, StyledEngineProvider } from '@mui/material/styles';
import { ThemeProvider } from '@mui/styles';
import { CssBaseline, Box, CircularProgress } from '@mui/material';
import { makeStyles } from '@mui/styles';
import theme from './theme';

// Import Store
import actionTypes from './store/actionTypes';
import { appReducer, initialState } from './store/reducer';

// Import Services
import apiService from './services/api';

// Import Components
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Notification from './components/Notification';

// Import Pages
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import OrdersPage from './pages/OrdersPage';
import ProfilePage from './pages/ProfilePage';

const useStyles = makeStyles((theme) => ({
  root: {
    display: 'flex',
    minHeight: '100vh',
    backgroundColor: '#f5f5f5',
  },
  toolbar: theme.mixins.toolbar,
  content: {
    flexGrow: 1,
    padding: theme.spacing(3),
    [theme.breakpoints.down('sm')]: {
      padding: theme.spacing(2),
    },
  },
  loadingContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 400,
  },
}));

function AppContent() {
  const classes = useStyles();
  const [state, dispatch] = useReducer(appReducer, initialState);
  const [currentPage, setCurrentPage] = useState('home');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    loadProducts();
    // eslint-disable-next-line
  }, []);

  const loadProducts = async () => {
    dispatch({ type: actionTypes.SET_LOADING, payload: true });
    try {
      const products = await apiService.getProducts();
      dispatch({ type: actionTypes.SET_PRODUCTS, payload: products });
    } catch (error) {
      dispatch({ type: actionTypes.SET_ERROR, payload: error.message || 'Failed to load products' });
    } finally {
      dispatch({ type: actionTypes.SET_LOADING, payload: false });
    }
  };

  const handleAddToCart = (product) => {
    dispatch({ type: actionTypes.ADD_TO_CART, payload: product });
    dispatch({ type: actionTypes.SET_SUCCESS, payload: `${product.title} added to cart!` });
  };

  const handleUpdateQuantity = (id, quantity) => {
    if (quantity < 1) return;
    dispatch({ type: actionTypes.UPDATE_QUANTITY, payload: { id, quantity } });
  };

  const handleRemoveFromCart = (id) => {
    dispatch({ type: actionTypes.REMOVE_FROM_CART, payload: id });
    dispatch({ type: actionTypes.SET_SUCCESS, payload: 'Item removed from cart' });
  };

  const handleCartClick = () => {
    if (state.cartItems.length > 0) {
      setCurrentPage('cart');
      setSidebarOpen(false);
    }
  };

  const handleCheckout = async (formData) => {
    dispatch({ type: actionTypes.SET_LOADING, payload: true });
    try {
      const result = await apiService.submitOrder({
        ...formData,
        items: state.cartItems,
        total: state.cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
      });
      
      // Never reaches here in error case, but kept for successful case
      const newOrder = {
        orderId: result.orderId,
        date: new Date().toISOString(),
        items: state.cartItems,
        total: state.cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
      };
      
      dispatch({ type: actionTypes.SET_ORDERS, payload: [...state.orders, newOrder] });
      dispatch({ type: actionTypes.CLEAR_CART });
      dispatch({ type: actionTypes.SET_SUCCESS, payload: `Order #${result.orderId} placed successfully!` });
      setCurrentPage('orders');
    } catch (error) {
      // Use the error message from the API service
      dispatch({ type: actionTypes.SET_ERROR, payload: error.message });
    } finally {
      dispatch({ type: actionTypes.SET_LOADING, payload: false });
    }
  };

  const handleUpdateProfile = (profileData) => {
    dispatch({ type: actionTypes.SET_USER, payload: profileData });
    dispatch({ type: actionTypes.SET_SUCCESS, payload: 'Profile updated successfully!' });
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'products':
        return <ProductsPage products={state.products} loading={state.loading} onAddToCart={handleAddToCart} />;
      case 'cart':
        return (
          <CartPage
            cartItems={state.cartItems}
            onUpdateQuantity={handleUpdateQuantity}
            onRemove={handleRemoveFromCart}
            onCheckout={() => setCurrentPage('checkout')}
          />
        );
      case 'checkout':
        return <CheckoutPage cartItems={state.cartItems} onSubmit={handleCheckout} loading={state.loading} />;
      case 'orders':
        return <OrdersPage orders={state.orders} />;
      case 'profile':
        return <ProfilePage user={state.user} onUpdateProfile={handleUpdateProfile} />;
      default:
        return <HomePage />;
    }
  };

  const pageTitles = {
    home: 'Home',
    products: 'Products',
    cart: 'Shopping Cart',
    checkout: 'Checkout',
    orders: 'My Orders',
    profile: 'My Profile'
  };

  const cartItemCount = state.cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Box className={classes.root}>
      <CssBaseline />
      <Header
        cartCount={cartItemCount}
        onMenuToggle={() => setSidebarOpen(!sidebarOpen)}
        onCartClick={handleCartClick}
        currentPage={pageTitles[currentPage]}
      />
      
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onNavigate={(page) => setCurrentPage(page)}
        currentPage={pageTitles[currentPage]}
      />
      
      <Box component="main" className={classes.content}>
        <div className={classes.toolbar} />
        {state.loading ? (
          <Box className={classes.loadingContainer}>
            <CircularProgress size={60} data-testid="loading-spinner" />
          </Box>
        ) : (
          <Suspense fallback={
            <Box className={classes.loadingContainer}>
              <CircularProgress size={60} data-testid="loading-spinner" />
            </Box>
          }>
            {renderPage()}
          </Suspense>
        )}
      </Box>

      {state.success && (
        <Notification
          message={state.success}
          type="success"
          onClose={() => dispatch({ type: actionTypes.SET_SUCCESS, payload: null })}
        />
      )}

      {state.error && (
        <Notification
          message={state.error}
          type="error"
          onClose={() => dispatch({ type: actionTypes.SET_ERROR, payload: null })}
        />
      )}
    </Box>
  );
}

export default function App() {
  return (
    <StyledEngineProvider injectFirst>
      <MuiThemeProvider theme={theme}>
        <ThemeProvider theme={theme}>
          <AppContent />
        </ThemeProvider>
      </MuiThemeProvider>
    </StyledEngineProvider>
  );
}