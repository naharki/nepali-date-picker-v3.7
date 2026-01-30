import React from "react";
import "./styles.css";
import Typography from "@mui/material/Typography";
import NepaliDatePicker from "./NepaliDatePicker";

export default function App() {
  const [selectedDate, setSelectedDate] = React.useState("");

  return (
    <div className="App">
        <Typography id="modal-modal-title" variant="h6" component="h2">
          Nepali Date Picker v3.7 for non-modal working fine
        </Typography>
        <NepaliDatePicker
          id="date_picker_in_non_modal"
          name="date_picker_in_non_modal"
          label="Select a date"
          value={selectedDate}
          onDateChange={(val) => setSelectedDate(val)}
        />
      
    </div>
  );
}
