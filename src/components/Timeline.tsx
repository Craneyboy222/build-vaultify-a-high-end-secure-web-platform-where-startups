import React from 'react';

interface TimelineEvent {
  date: string;
  title: string;
  description: string;
}

interface TimelineProps {
  events: TimelineEvent[];
}

const Timeline: React.FC<TimelineProps> = ({ events }) => {
  return (
    <ul className="timeline">
      {events.map((event, index) => (
        <li key={index} className="mb-8">
          <div className="flex items-center mb-1">
            <span className="text-sm font-semibold text-gray-500 mr-2">{event.date}</span>
            <span className="text-lg font-bold text-gray-900">{event.title}</span>
          </div>
          <p className="text-gray-700">{event.description}</p>
        </li>
      ))}
    </ul>
  );
};

export default Timeline;