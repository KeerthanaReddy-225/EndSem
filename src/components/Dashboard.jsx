import React from 'react';
import { Typography, Paper, List, ListItem, ListItemText } from '@mui/material';

export default function Dashboard({ user, courses }) {
  return (
    <div>
      <Typography variant="h4" gutterBottom>Dashboard</Typography>
      <Paper sx={{ p: 2, mb: 3 }}>
        <Typography variant="h6">Welcome{user ? `, ${user.name}` : ''}!</Typography>
        <Typography variant="body2">This is your student dashboard. Quick links and overview will appear here.</Typography>
      </Paper>

      <Typography variant="h6">Enrolled / Recommended Courses</Typography>
      <List>
        {courses.map((c) => (
          <ListItem key={c.id} divider>
            <ListItemText primary={`${c.code} — ${c.title}`} />
          </ListItem>
        ))}
      </List>
    </div>
  );
}
