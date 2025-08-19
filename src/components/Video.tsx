import React from 'react';

type VideoProps = {
  src: string;
  controls?: boolean;
  autoPlay?: boolean;
  loop?: boolean;
  muted?: boolean;
  className?: string;
};

const VideoComponent: React.FC<VideoProps> = ({ src, controls = true, autoPlay = false, loop = false, muted = false, className }) => {
  return (
    <video
      src={src}
      controls={controls}
      autoPlay={autoPlay}
      loop={loop}
      muted={muted}
      className={className}
      aria-label="video player"
    />
  );
};

export default VideoComponent;
