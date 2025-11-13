// pages/HomePage.js
import React from 'react';
import { Container, Grid, Paper, Typography, Box } from '@mui/material';
import { ShoppingCart, CheckCircle, Category } from '@mui/icons-material';
import { makeStyles } from '@mui/styles';

const useStyles = makeStyles((theme) => ({
  container: {
    paddingTop: theme.spacing(4),
    paddingBottom: theme.spacing(4),
  },
  hero: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    padding: theme.spacing(6),
    borderRadius: theme.shape.borderRadius,
    marginBottom: theme.spacing(4),
  },
  heroTitle: {
    fontWeight: 'bold',
    marginBottom: theme.spacing(1),
  },
  featureCard: {
    padding: theme.spacing(4),
    textAlign: 'center',
    height: '100%',
    transition: 'all 0.3s ease',
    '&:hover': {
      transform: 'translateY(-8px)',
      boxShadow: theme.shadows[8],
    },
  },
  featureIcon: {
    fontSize: 48,
    marginBottom: theme.spacing(2),
  },
  featureTitle: {
    fontWeight: 'bold',
    marginBottom: theme.spacing(1),
  },
  categoriesSection: {
    marginTop: theme.spacing(4),
  },
  categoriesCard: {
    padding: theme.spacing(4),
  },
  categoriesTitle: {
    fontWeight: 'bold',
    marginBottom: theme.spacing(3),
  },
  categoryChip: {
    padding: theme.spacing(2),
    textAlign: 'center',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    '&:hover': {
      backgroundColor: theme.palette.action.hover,
      transform: 'scale(1.05)',
    },
  },
}));

const HomePage = () => {
  const classes = useStyles();

  const features = [
    {
      icon: <Category className={classes.featureIcon} style={{ color: '#3f51b5' }} />,
      title: 'Wide Selection',
      description: 'Browse through our extensive product catalog from FakeStore API',
    },
    {
      icon: <ShoppingCart className={classes.featureIcon} style={{ color: '#4caf50' }} />,
      title: 'Easy Shopping',
      description: 'Add items to cart with a single click',
    },
    {
      icon: <CheckCircle className={classes.featureIcon} style={{ color: '#9c27b0' }} />,
      title: 'Fast Checkout',
      description: 'Quick and secure checkout process',
    },
  ];

  const categories = ['Electronics', 'Jewelery', "Men's Clothing", "Women's Clothing"];

  return (
    <Container maxWidth="lg" className={classes.container}>
      <Paper className={classes.hero} elevation={3} data-testid="hero-section">
        <Typography variant="h3" className={classes.heroTitle}>
          Welcome to ShopEase
        </Typography>
        <Typography variant="h6">
          Your one-stop shop for quality products
        </Typography>
      </Paper>

      <Grid container spacing={3}>
        {features.map((feature, index) => (
          <Grid flex={1} width={{ xs: '100%', sm: '50%', md: '33.33%' }} p={1.5} key={index}>
            <Paper className={classes.featureCard} elevation={2} data-testid="feature-card">
              {feature.icon}
              <Typography variant="h6" className={classes.featureTitle}>
                {feature.title}
              </Typography>
              <Typography variant="body2" color="textSecondary">
                {feature.description}
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>

      <Box className={classes.categoriesSection}>
        <Paper className={classes.categoriesCard} elevation={2}>
          <Typography variant="h5" className={classes.categoriesTitle}>
            Featured Categories
          </Typography>
          <Grid container spacing={2}>
            {categories.map((category, index) => (
              <Grid flex={1} width={{ xs: '50%', sm: '25%' }} p={1} key={index}>
                <Paper className={classes.categoryChip} elevation={1} data-testid="category-chip">
                  <Typography variant="body1" style={{ fontWeight: 500 }}>
                    {category}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Paper>
      </Box>
    </Container>
  );
};

export default HomePage;