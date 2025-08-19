import React from 'react';

interface FilterProps {
  options: string[];
  onFilterChange: (selected: string) => void;
}

const Filter: React.FC<FilterProps> = ({ options, onFilterChange }) => {
  return (
    <select
      aria-label="Filter Options"
      onChange={(e) => onFilterChange(e.target.value)}
      className="border rounded p-2"
    >
      {options.map((option) => (
        <option value={option} key={option}>
          {option}
        </option>
      ))}
    </select>
  );
};

export default Filter;
