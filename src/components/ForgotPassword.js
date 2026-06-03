import * as React from 'react';
import PropTypes from 'prop-types';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import { TextField } from '@mui/material';

function ForgotPassword({ open, handleClose,setUser,handleForgetPassword }) {
  return (
    <Dialog
      open={open}
      onClose={handleClose}
      slotProps={{
        paper: {
          component: 'form',
          onSubmit: (event) => {
            event.preventDefault();
            event.stopPropagation();
            handleForgetPassword();
          },
          sx: { backgroundImage: 'none' },
        },
      }}
    >
      <DialogTitle>Reset password</DialogTitle>
      <DialogContent
        sx={{ display: 'flex', flexDirection: 'column', gap: 2, width: '100%' }}
      >
        <DialogContentText>
          Enter your account&apos;s email address, and new password.
        </DialogContentText>
       <TextField
  autoFocus
  required
  label="Email address"
  placeholder="Email address"
  type="email"
  fullWidth
  onChange={(e) =>
    setUser((prev) => ({
      ...prev,
      email: e.target.value,
    }))
  }
/>
          <TextField
          autoFocus
          required
          margin="dense"
          id="password"
          name="Password"
          label="Password"
          placeholder="Password"
          type="password"
          fullWidth
          onChange={(e) =>
    setUser((prev) => ({
      ...prev,
      password: e.target.value,
    }))
  }
        />
      </DialogContent>
      <DialogActions sx={{ pb: 3, px: 3 }}>
        <Button onClick={handleClose}>Cancel</Button>
        <Button variant="contained" type="submit"  >
          Continue
        </Button>
      </DialogActions>
    </Dialog>
  );
}

ForgotPassword.propTypes = {
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
};

export default ForgotPassword;