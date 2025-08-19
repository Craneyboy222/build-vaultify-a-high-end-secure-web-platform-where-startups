import React from 'react';
import Image from 'next/image';

type ImageProps = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
};

const ImageComponent: React.FC<ImageProps> = ({ src, alt, width, height, className }) => {
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
      loading="lazy"
      aria-label={alt}
    />
  );
};

export default ImageComponent;
