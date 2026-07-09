import React, { useState } from "react";

export function VideoPreviewPlayer({ src, poster, title }) {
  const [isActive, setIsActive] = useState(false);

  if (isActive) {
    return (
      <video
        src={src}
        poster={poster}
        controls
        autoPlay
        preload="metadata"
        className="video-preview-media"
      />
    );
  }

  return (
    <button
      type="button"
      className="video-preview-trigger"
      onClick={() => setIsActive(true)}
      aria-label={`播放视频：${title}`}
    >
      <img
        src={poster}
        alt={title}
        loading="lazy"
        className="video-preview-media"
      />
      <span className="video-preview-overlay">
        <span className="video-preview-play">Play</span>
      </span>
    </button>
  );
}
