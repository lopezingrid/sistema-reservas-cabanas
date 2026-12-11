import { Box } from "@mui/material";
import {
  LocalizationProvider,
  DatePicker,
  DateTimePicker,
} from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";

export default function SelectorFecha({
  fechaCheckIn,
  fechaCheckOut,
  fechaLimitePago,
  handleDateChange,
}) {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Box sx={{ display: "flex", gap: 2 }}>
        {/* Fecha Check In */}
        <DatePicker
          label="Fecha Check In"
          value={fechaCheckIn}
          onChange={(newValue) => handleDateChange("fechaCheckIn", newValue)}
          format="DD/MM/YYYY"
          slotProps={{ textField: { fullWidth: true } }}
        />

        {/* Fecha Check Out */}
        <DatePicker
          label="Fecha Check Out"
          value={fechaCheckOut}
          onChange={(newValue) => handleDateChange("fechaCheckOut", newValue)}
          format="DD/MM/YYYY"
          slotProps={{ textField: { fullWidth: true } }}
        />
      </Box>

      {/* Fecha Límite de Pago */}
      <DateTimePicker
        label="Fecha Límite de Pago"
        value={fechaLimitePago}
        onChange={(newValue) => handleDateChange("fechaLimitePago", newValue)}
        format="DD/MM/YYYY HH:mm"
        ampm={false}
        slotProps={{ textField: { fullWidth: true } }}
      />
    </LocalizationProvider>
  );
}
