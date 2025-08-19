import React from 'react';

interface SortProps {
  options: { value: string; label: string }[];
  onSortChange: (value: string) => void;
}

const Sort: React.FC<SortProps> = ({ options, onSortChange }) => {
  return (
    <select
      aria-label="Sort Options"
      onChange={(e) => onSortChange(e.target.value)}
      className="border rounded p-2"
    >
      {options.map((option) => (
        <option value={option.value} key={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
};

export default Sort;
