import React, { useState } from "react";
import {
  Grid,
  TextField,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  FormHelperText,
  RadioGroup,
  FormControlLabel,
  Radio,
  Checkbox,
  Button,
  Snackbar,
} from "@mui/material";
import { DatePicker, TimePicker } from "@mui/x-date-pickers";
import dayjs from "dayjs";

const doctors = [
  { name: "Dr. Rao", dept: "Cardiology" },
  { name: "Dr. Meera", dept: "Dermatology" },
  { name: "Dr. Arjun", dept: "Pediatrics" },
];

const departments = ["Cardiology", "Dermatology", "Pediatrics", "General Medicine"];

function AppointmentForm({ onAddAppointment }) {
  const [formData, setFormData] = useState({
    patientName: "",
    phoneNumber: "",
    email: "",
    doctor: "",
    department: "",
    appointmentDate: null,
    appointmentTime: null,
    visitType: "New",
    symptoms: "",
    consent: false,
  });

  const [errors, setErrors] = useState({});
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  function validate() {
    let newErrors = {};

    if (!formData.patientName.trim()) newErrors.patientName = "Patient name is required";
    if (!/^\d{10}$/.test(formData.phoneNumber)) newErrors.phoneNumber = "Phone must be 10 digits";
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = "Invalid email format";
    if (!formData.doctor) newErrors.doctor = "Doctor is required";
    if (!formData.department) newErrors.department = "Department is required";
    if (!formData.appointmentDate || !dayjs(formData.appointmentDate).isAfter(dayjs(), "day"))
      newErrors.appointmentDate = "Select a future date";
    if (!formData.appointmentTime) newErrors.appointmentTime = "Appointment time is required";
    else {
      const hour = dayjs(formData.appointmentTime).hour();
      if (hour < 9 || hour >= 17) newErrors.appointmentTime = "Time must be 09:00–17:00";
    }
    if (formData.symptoms.length > 200) newErrors.symptoms = "Max 200 characters allowed";
    if (!formData.consent) newErrors.consent = "Consent is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleChange(name, value) {
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      validate();
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    onAddAppointment({
      ...formData,
      id: Date.now(),
      appointmentDate: dayjs(formData.appointmentDate),
      appointmentTime: dayjs(formData.appointmentTime),
    });
    setSnackbarOpen(true);
    handleReset();
  }

  function handleReset() {
    setFormData({
      patientName: "",
      phoneNumber: "",
      email: "",
      doctor: "",
      department: "",
      appointmentDate: null,
      appointmentTime: null,
      visitType: "New",
      symptoms: "",
      consent: false,
    });
    setErrors({});
  }

  const isSubmitDisabled =
    !formData.patientName ||
    !formData.phoneNumber ||
    !formData.doctor ||
    !formData.department ||
    !formData.appointmentDate ||
    !formData.appointmentTime ||
    !formData.consent ||
    Object.keys(errors).length > 0;

  return (
    <form onSubmit={handleSubmit} noValidate>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          <TextField
            label="Patient Name"
            value={formData.patientName}
            onChange={(e) => handleChange("patientName", e.target.value)}
            error={!!errors.patientName}
            helperText={errors.patientName}
            required
            fullWidth
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <TextField
            label="Phone Number"
            value={formData.phoneNumber}
            onChange={(e) => handleChange("phoneNumber", e.target.value)}
            error={!!errors.phoneNumber}
            helperText={errors.phoneNumber}
            inputProps={{ maxLength: 10 }}
            required
            fullWidth
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <TextField
            label="Email"
            value={formData.email}
            onChange={(e) => handleChange("email", e.target.value)}
            error={!!errors.email}
            helperText={errors.email || "Optional"}
            fullWidth
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <FormControl fullWidth error={!!errors.doctor} required>
            <InputLabel>Doctor</InputLabel>
            <Select
              value={formData.doctor}
              label="Doctor"
              onChange={(e) => handleChange("doctor", e.target.value)}
            >
              {doctors.map((doc) => (
                <MenuItem key={doc.name} value={`${doc.name} – ${doc.dept}`}>
                  {`${doc.name} – ${doc.dept}`}
                </MenuItem>
              ))}
            </Select>
            <FormHelperText>{errors.doctor}</FormHelperText>
          </FormControl>
        </Grid>

        <Grid item xs={12} sm={6}>
          <FormControl fullWidth error={!!errors.department} required>
            <InputLabel>Department</InputLabel>
            <Select
              value={formData.department}
              label="Department"
              onChange={(e) => handleChange("department", e.target.value)}
            >
              {departments.map((dept) => (
                <MenuItem key={dept} value={dept}>
                  {dept}
                </MenuItem>
              ))}
            </Select>
            <FormHelperText>{errors.department}</FormHelperText>
          </FormControl>
        </Grid>

        <Grid item xs={12} sm={6}>
          <DatePicker
            label="Appointment Date"
            value={formData.appointmentDate}
            onChange={(newValue) => handleChange("appointmentDate", newValue)}
            disablePast
            renderInput={(params) => (
              <TextField
                {...params}
                error={!!errors.appointmentDate}
                helperText={errors.appointmentDate}
                required
                fullWidth
              />
            )}
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <TimePicker
            label="Appointment Time"
            value={formData.appointmentTime}
            onChange={(newValue) => handleChange("appointmentTime", newValue)}
            minTime={dayjs("09:00", "HH:mm")}
            maxTime={dayjs("17:00", "HH:mm")}
            renderInput={(params) => (
              <TextField
                {...params}
                error={!!errors.appointmentTime}
                helperText={errors.appointmentTime}
                required
                fullWidth
              />
            )}
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <FormControl component="fieldset" fullWidth>
            <RadioGroup
              row
              value={formData.visitType}
              onChange={(e) => handleChange("visitType", e.target.value)}
            >
              <FormControlLabel value="New" control={<Radio />} label="New" />
              <FormControlLabel value="Follow-up" control={<Radio />} label="Follow-up" />
            </RadioGroup>
          </FormControl>
        </Grid>

        <Grid item xs={12}>
          <TextField
            label="Symptoms / Notes"
            value={formData.symptoms}
            onChange={(e) => handleChange("symptoms", e.target.value)}
            multiline
            rows={3}
            fullWidth
            inputProps={{ maxLength: 200 }}
            error={!!errors.symptoms}
            helperText={errors.symptoms || "Optional, max 200 chars"}
          />
        </Grid>

        <Grid item xs={12}>
          <FormControl error={!!errors.consent} required>
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.consent}
                  onChange={(e) => handleChange("consent", e.target.checked)}
                />
              }
              label="I agree to clinic policies"
            />
            <FormHelperText>{errors.consent}</FormHelperText>
          </FormControl>
        </Grid>

        <Grid item xs={12} sm={6}>
          <Button type="submit" variant="contained" disabled={isSubmitDisabled} fullWidth>
            Submit
          </Button>
        </Grid>

        <Grid item xs={12} sm={6}>
          <Button variant="outlined" onClick={handleReset} fullWidth>
            Reset
          </Button>
        </Grid>
      </Grid>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={() => setSnackbarOpen(false)}
        message="Appointment booked"
      />
    </form>
  );
}

export default AppointmentForm;
