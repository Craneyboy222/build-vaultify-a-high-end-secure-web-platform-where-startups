import React from 'react';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import 'react-big-calendar/lib/css/react-big-calendar.css';

type CalendarProps = {
  events: Array<{ start: Date; end: Date; title: string }>;
  className?: string;
};

const localizer = momentLocalizer(moment);

const CalendarComponent: React.FC<CalendarProps> = ({ events, className }) => {
  return (
    <div className={className} aria-label="calendar">
      <Calendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        style={{ height: 500 }}
      />
    </div>
  );
};

export default CalendarComponent;
