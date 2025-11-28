import React, { useState } from 'react';
import { TextField, Button, Paper, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function Login({ setUser }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // simple fake auth for demo
    const fakeUser = { name: 'Student User', email };
    setUser(fakeUser);
    navigate('/');
  };

  return (
    <Paper sx={{ p: 3, maxWidth: 480, mx: 'auto' }}>
      <Typography variant="h5" gutterBottom>Login</Typography>
      <form onSubmit={handleSubmit}>
        <TextField label="Email" value={email} onChange={(e) => setEmail(e.target.value)} fullWidth sx={{ mb: 2 }} />
        <TextField label="Password" value={password} onChange={(e) => setPassword(e.target.value)} type="password" fullWidth sx={{ mb: 2 }} />
        <Button type="submit" variant="contained">Login</Button>
      </form>
    </Paper>
  );
}
