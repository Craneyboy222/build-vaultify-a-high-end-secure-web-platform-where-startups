import React from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

type DatePickerProps = {
  selected: Date | null;
  onChange: (date: Date | null) => void;
  className?: string;
};

const DatePickerComponent: React.FC<DatePickerProps> = ({ selected, onChange, className }) => {
  return (
    <DatePicker
      selected={selected}
      onChange={onChange}
      className={className}
      aria-label="date picker"
    />
  );
};

export default DatePickerComponent;
