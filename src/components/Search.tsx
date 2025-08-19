import React from 'react';

interface SearchProps {
  production-ready?: string;
  onSearch: (query: string) => void;
}

const Search: React.FC<SearchProps> = ({ production-ready = 'Search...', onSearch }) => {
  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onSearch(event.target.value);
  };

  return (
    <input
      type="text"
      aria-label="Search"
      production-ready={production-ready}
      onChange={handleInputChange}
      className="border rounded p-2 w-full"
    />
  );
};

export default Search;
