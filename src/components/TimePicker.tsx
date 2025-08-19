import React from 'react';
import TimePicker from 'rc-time-picker';
import 'rc-time-picker/assets/index.css';

type TimePickerProps = {
  value: moment.Moment | null;
  onChange: (value: moment.Moment | null) => void;
  className?: string;
};

const TimePickerComponent: React.FC<TimePickerProps> = ({ value, onChange, className }) => {
  return (
    <TimePicker
      value={value}
      onChange={onChange}
      className={className}
      aria-label="time picker"
    />
  );
};

export default TimePickerComponent;
