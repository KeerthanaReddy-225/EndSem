import React from 'react';
import { Typography, Paper, Button } from '@mui/material';

export default function Profile({ user, setUser }) {
  const handleEdit = () => {
    // placeholder: in a real app you'd open a form
    const updated = { ...user, name: user ? user.name : 'Student' };
    setUser(updated);
  };

  return (
    <div>
      <Typography variant="h4" gutterBottom>Profile</Typography>
      <Paper sx={{ p: 2 }}>
        <Typography variant="h6">{user ? user.name : 'Guest'}</Typography>
        <Typography variant="body2">{user ? user.email : 'Not logged in'}</Typography>
        <Button sx={{ mt: 2 }} variant="contained" onClick={handleEdit} disabled={!user}>Edit Profile</Button>
      </Paper>
    </div>
  );
}
