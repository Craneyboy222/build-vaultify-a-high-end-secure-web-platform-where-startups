import React from 'react';

interface ReviewProps {
  rating: number;
  comment: string;
  author: string;
}

const Review: React.FC<ReviewProps> = ({ rating, comment, author }) => {
  return (
    <div className="border p-4 rounded-md shadow-sm">
      <div className="flex items-center mb-2">
        <span className="font-bold mr-2">{author}</span>
        <span className="text-yellow-500">{'★'.repeat(rating)}</span>
      </div>
      <p>{comment}</p>
    </div>
  );
};

export default Review;