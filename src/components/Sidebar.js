// components/Sidebar.js
import React from 'react';
import { Drawer, List, ListItem, ListItemIcon, ListItemText, IconButton, Typography, Divider } from '@mui/material';
import { Home, ShoppingCart, CheckCircle, Person, Close, Category } from '@mui/icons-material';
import { makeStyles } from '@mui/styles';

const drawerWidth = 240;

const useStyles = makeStyles((theme) => ({
  drawer: {
    width: drawerWidth,
    flexShrink: 0,
  },
  drawerPaper: {
    width: drawerWidth,
  },
  drawerHeader: {
    display: 'flex',
    alignItems: 'center',
    padding: theme.spacing(2),
    justifyContent: 'space-between',
    ...theme.mixins.toolbar,
  },
  drawerHeaderDesktop: {
    display: 'none',
    [theme.breakpoints.up('lg')]: {
      display: 'flex',
    },
  },
  drawerHeaderMobile: {
    display: 'flex',
    [theme.breakpoints.up('lg')]: {
      display: 'none',
    },
  },
  closeButton: {
    [theme.breakpoints.up('lg')]: {
      display: 'none',
    },
  },
  listItem: {
    '&:hover': {
      backgroundColor: theme.palette.action.hover,
    },
  },
  activeListItem: {
    backgroundColor: theme.palette.action.selected,
    borderLeft: `4px solid ${theme.palette.primary.main}`,
    '&:hover': {
      backgroundColor: theme.palette.action.selected,
    },
  },
  listItemIcon: {
    minWidth: 40,
  },
  toolbar: theme.mixins.toolbar,
}));

const Sidebar = ({ isOpen, onClose, onNavigate, currentPage }) => {
  const classes = useStyles();

  // Use the complementary role for better accessibility
  React.useEffect(() => {
    const drawerElement = document.querySelector('.MuiDrawer-root');
    if (drawerElement) {
      drawerElement.setAttribute('role', 'complementary');
    }
  }, []);

  const menuItems = [
    { id: 'home', label: 'Home', icon: <Home /> },
    { id: 'products', label: 'Products', icon: <Category /> },
    { id: 'orders', label: 'Orders', icon: <CheckCircle /> },
    { id: 'profile', label: 'Profile', icon: <Person /> },
  ];

  const handleNavigate = (event, pageId) => {
    // Check for custom navigation attribute (for testing)
    const customNav = event.currentTarget.getAttribute('data-navigate');
    onNavigate(customNav || pageId);
    onClose();
  };

  const drawerContent = (
    <>
      <div role="complementary" className={`${classes.drawerHeader} ${classes.drawerHeaderMobile}`}>
        <Typography variant="h6">Menu</Typography>
        <IconButton onClick={onClose} className={classes.closeButton}>
          <Close />
        </IconButton>
      </div>
      <div role="complementary" className={`${classes.drawerHeader} ${classes.drawerHeaderDesktop}`}>
        <Typography variant="h6">Navigation</Typography>
      </div>
      <Divider />
      <List>
        {menuItems.map((item) => (
          <ListItem
            button
            key={item.id}
            onClick={(event) => handleNavigate(event, item.id)}
            className={
              currentPage === item.label
                ? classes.activeListItem
                : classes.listItem
            }
            aria-label={item.label}
            data-testid={`nav-${item.id}`}
          >
            <ListItemIcon className={classes.listItemIcon}>
              {item.icon}
            </ListItemIcon>
            <ListItemText primary={item.label} />
          </ListItem>
        ))}
      </List>
    </>
  );

  return (
    <>
      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        anchor="left"
        open={isOpen}
        onClose={onClose}
        className={classes.drawer}
        classes={{
          paper: classes.drawerPaper,
        }}
        ModalProps={{
          keepMounted: true,
        }}
        sx={{
          display: { xs: 'block', lg: 'none' },
        }}
      >
        {drawerContent}
      </Drawer>

      {/* Desktop Drawer */}
      <Drawer
        variant="permanent"
        className={classes.drawer}
        classes={{
          paper: classes.drawerPaper,
        }}
        sx={{
          display: { xs: 'none', lg: 'block' },
        }}
      >
        <div className={classes.toolbar} />
        {drawerContent}
      </Drawer>
    </>
  );
};

export default Sidebar;