// components/Notification.js
import React, { useEffect } from 'react';
import { Snackbar, Alert, IconButton } from '@mui/material';
import { Close } from '@mui/icons-material';
import { makeStyles } from '@mui/styles';

const useStyles = makeStyles((theme) => ({
  snackbar: {
    top: theme.spacing(10),
  },
  alert: {
    minWidth: 300,
    boxShadow: theme.shadows[4],
  },
}));

const Notification = ({ message, type, onClose }) => {
  const classes = useStyles();

  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <Snackbar
      open={true}
      anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      className={classes.snackbar}
    >
      <Alert
        severity={type === 'success' ? 'success' : 'error'}
        className={classes.alert}
        action={
          <IconButton size="small" aria-label="close" color="inherit" onClick={onClose}>
            <Close fontSize="small" />
          </IconButton>
        }
      >
        {message}
      </Alert>
    </Snackbar>
  );
};

export default Notification;