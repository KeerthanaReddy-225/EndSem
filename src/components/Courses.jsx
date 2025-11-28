import React from 'react';
import { Typography, Card, CardContent, Grid, Button } from '@mui/material';

export default function Courses({ courses }) {
  return (
    <div>
      <Typography variant="h4" gutterBottom>Courses</Typography>
      <Grid container spacing={2}>
        {courses.map((c) => (
          <Grid item xs={12} sm={6} md={4} key={c.id}>
            <Card>
              <CardContent>
                <Typography variant="subtitle1">{c.code}</Typography>
                <Typography variant="h6" gutterBottom>{c.title}</Typography>
                <Button size="small">View</Button>
                <Button size="small">Enroll</Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  );
}
