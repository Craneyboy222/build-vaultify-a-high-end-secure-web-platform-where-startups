import React, { useState } from 'react';

interface RatingProps {
  max: number;
  onRate: (rating: number) => void;
}

const Rating: React.FC<RatingProps> = ({ max, onRate }) => {
  const [rating, setRating] = useState(0);

  const handleRate = (rate: number) => {
    setRating(rate);
    onRate(rate);
  };

  return (
    <div aria-label="Rating">
      {[...Array(max)].map((_, i) => (
        <span
          key={i}
          onClick={() => handleRate(i + 1)}
          className={i < rating ? 'text-yellow-500' : 'text-gray-300'}
          role="button"
          aria-label={`Rate ${i + 1}`}
        >
          ★
        </span>
      ))}
    </div>
  );
};

export default Rating;
