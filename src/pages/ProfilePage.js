// pages/ProfilePage.js
import React, { useState } from 'react';
import { Container, Paper, Typography, TextField, Button, Box, Avatar, Snackbar, Alert } from '@mui/material';
import { Person } from '@mui/icons-material';
import { makeStyles } from '@mui/styles';

const useStyles = makeStyles((theme) => ({
  container: {
    paddingTop: theme.spacing(4),
    paddingBottom: theme.spacing(4),
    maxWidth: 800,
  },
  pageTitle: {
    fontWeight: 'bold',
    marginBottom: theme.spacing(3),
  },
  paper: {
    padding: theme.spacing(4),
  },
  profileHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(3),
    marginBottom: theme.spacing(4),
  },
  avatar: {
    width: 80,
    height: 80,
    backgroundColor: theme.palette.primary.light,
  },
  avatarIcon: {
    fontSize: 40,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontWeight: 'bold',
    fontSize: '1.5rem',
    marginBottom: theme.spacing(0.5),
  },
  userEmail: {
    color: theme.palette.text.secondary,
  },
  formSection: {
    display: 'grid',
    gap: theme.spacing(3),
  },
  formField: {
    '& .MuiOutlinedInput-root': {
      '&:hover fieldset': {
        borderColor: theme.palette.primary.main,
      },
    },
  },
  updateButton: {
    marginTop: theme.spacing(2),
    padding: theme.spacing(1.5),
    fontSize: '1rem',
    fontWeight: 'bold',
  },
}));

const ProfilePage = ({ user, onUpdateProfile }) => {
  const classes = useStyles();
  const [formData, setFormData] = useState({
    name: user?.name || 'John Doe',
    email: user?.email || 'john.doe@example.com',
    phone: user?.phone || '+1 234 567 8900',
    address: user?.address || '123 Main Street, New York, NY 10001',
  });
  const [errors, setErrors] = useState({});
  const [notification, setNotification] = useState({ open: false, message: '', severity: 'success' });

  const validate = () => {
    const newErrors = {};
    
    // Name validation
    if (!formData.name?.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    } else if (formData.name.trim().length > 50) {
      newErrors.name = 'Name must not exceed 50 characters';
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email?.trim()) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Phone validation
    const phoneRegex = /^[+]?[\d\s-()]+$/;
    if (!formData.phone?.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    // Address validation
    if (!formData.address?.trim()) {
      newErrors.address = 'Address is required';
    } else if (formData.address.trim().length < 10) {
      newErrors.address = 'Address must be at least 10 characters';
    } else if (formData.address.trim().length > 200) {
      newErrors.address = 'Address must not exceed 200 characters';
    }

    // For debugging
    console.log('Form Data:', formData);
    console.log('Validation Errors:', newErrors);

    setErrors(newErrors);
    const isValid = Object.keys(newErrors).length === 0;
    console.log('Is Form Valid:', isValid);
    return isValid;
  };

  const handleChange = (field) => (e) => {
    setFormData({ ...formData, [field]: e.target.value });
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors({ ...errors, [field]: '' });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validate()) {
      const trimmedData = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        address: formData.address.trim()
      };
      
      // Call parent callback if provided
      if (onUpdateProfile) {
        onUpdateProfile(trimmedData);
      }

      // Show success notification after update
      setNotification({
        open: true,
        message: 'Profile updated successfully!',
        severity: 'success',
      });
      
      // Update form data with trimmed values
      setFormData(trimmedData);
    } else {
      setNotification({
        open: true,
        message: 'Please fix the errors in the form',
        severity: 'error',
      });
    }
  };

  const handleCloseNotification = () => {
    setNotification({ ...notification, open: false });
  };

  return (
    <Container className={classes.container}>
      <Typography variant="h4" className={classes.pageTitle}>
        My Profile
      </Typography>

      <Paper className={classes.paper} elevation={3}>
        <Box className={classes.profileHeader}>
          <Avatar className={classes.avatar}>
            <Person className={classes.avatarIcon} />
          </Avatar>
          <Box className={classes.userInfo}>
            <Typography className={classes.userName}>
              {formData.name}
            </Typography>
            <Typography className={classes.userEmail}>
              {formData.email}
            </Typography>
          </Box>
        </Box>

  <form role="form" onSubmit={handleSubmit}>
          <Box className={classes.formSection}>
            <TextField
              fullWidth
              label="Full Name"
              variant="outlined"
              value={formData.name}
              onChange={handleChange('name')}
              error={!!errors.name}
              helperText={errors.name || 'Enter your full name (2-50 characters)'}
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
              helperText={errors.email || 'Enter a valid email address'}
              className={classes.formField}
              required
            />
            <TextField
              fullWidth
              label="Phone"
              type="tel"
              variant="outlined"
              value={formData.phone}
              onChange={handleChange('phone')}
              error={!!errors.phone}
              helperText={errors.phone || 'Enter your phone number with country code'}
              className={classes.formField}
              required
            />
            <TextField
              fullWidth
              label="Address"
              variant="outlined"
              multiline
              rows={3}
              value={formData.address}
              onChange={handleChange('address')}
              error={!!errors.address}
              helperText={errors.address || 'Enter your complete address (10-200 characters)'}
              className={classes.formField}
              required
            />
            <Button
              type="submit"
              variant="contained"
              color="primary"
              className={classes.updateButton}
            >
              Update Profile
            </Button>
          </Box>
        </form>
      </Paper>

      <Snackbar
        open={notification.open}
        autoHideDuration={4000}
        onClose={handleCloseNotification}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert
          onClose={handleCloseNotification}
          severity={notification.severity}
          sx={{ width: '100%' }}
        >
          {notification.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default ProfilePage;