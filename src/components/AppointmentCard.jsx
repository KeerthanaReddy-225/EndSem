import React, { useState } from 'react';
import { Card, CardHeader, CardContent, CardActions, Typography, Chip, IconButton, Dialog, DialogActions, DialogTitle, Button, Avatar } from '@mui/material';
import CancelIcon from '@mui/icons-material/Cancel';
import EditIcon from '@mui/icons-material/Edit';

function AppointmentCard({ appointment, onCancel }) {
  const [confirmOpen, setConfirmOpen] = useState(false);

  const handleConfirmCancel = () => {
    onCancel();
    setConfirmOpen(false);
  };

  const initials = appointment.doctor.split(' ').map(n => n[0]).join('');

  return (
    <>
      <Card>
        <CardHeader
          avatar={<Avatar>{initials}</Avatar>}
          title={`${appointment.doctor}`}
          subheader={appointment.department}
        />
        <CardContent>
          <Typography>{`Date: ${appointment.appointmentDate.format('DD MMM YYYY')}`}</Typography>
          <Typography>{`Time: ${appointment.appointmentTime.format('HH:mm')}`}</Typography>
          <Typography>{`Patient: ${appointment.patientName}`}</Typography>
          <Typography>{`Phone: ${appointment.phoneNumber}`}</Typography>
          <Chip label={appointment.visitType} />
          <Chip label="Booked" color="primary" />
        </CardContent>
        <CardActions>
          {/* Optional Edit button */}
          {/* Edit can open a modal or re-use form with data prefilled */}
          <IconButton onClick={() => setConfirmOpen(true)} aria-label="cancel">
            <CancelIcon />
          </IconButton>
        </CardActions>
      </Card>

      <Dialog open={confirmOpen} onClose={() => setConfirmOpen(false)}>
        <DialogTitle>Confirm Cancel Appointment?</DialogTitle>
        <DialogActions>
          <Button onClick={() => setConfirmOpen(false)}>No</Button>
          <Button onClick={handleConfirmCancel} color="error">Yes</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

export default AppointmentCard;
