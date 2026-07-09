import React, { useEffect, useMemo, useState } from "react";

const ROTATION_INTERVAL = 3000;

export function HeroCarousel({ images }) {
  const loopImages = useMemo(() => [...images, ...images, ...images], [images]);
  const [activeIndex, setActiveIndex] = useState(images.length);
  const [isAnimating, setIsAnimating] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || images.length <= 1) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setIsAnimating(true);
      setActiveIndex((current) => current + 1);
    }, ROTATION_INTERVAL);

    return () => window.clearInterval(timer);
  }, [images.length, isPaused]);

  useEffect(() => {
    if (activeIndex < images.length * 2) {
      return undefined;
    }

    const resetTimer = window.setTimeout(() => {
      setIsAnimating(false);
      setActiveIndex(images.length);
    }, 850);

    return () => window.clearTimeout(resetTimer);
  }, [activeIndex, images.length]);

  useEffect(() => {
    if (isAnimating) {
      return undefined;
    }

    const frame = window.requestAnimationFrame(() => {
      setIsAnimating(true);
    });

    return () => window.cancelAnimationFrame(frame);
  }, [isAnimating]);

  function getCardClassName(index) {
    const offset = index - activeIndex;

    if (offset === 0 || offset === 4) {
      return "hero-carousel-card is-edge";
    }

    if (offset === 1 || offset === 3) {
      return "hero-carousel-card is-side";
    }

    if (offset === 2) {
      return "hero-carousel-card is-center";
    }

    return "hero-carousel-card";
  }

  return (
    <div
      className="hero-carousel-shell"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      data-reveal
    >
      <div
        className={isAnimating ? "hero-carousel-track is-animating" : "hero-carousel-track"}
        style={{ transform: `translateX(calc(-1 * ${activeIndex} * (var(--hero-card-width) + var(--hero-card-gap))))` }}
      >
        {loopImages.map((image, index) => (
          <figure
            className={getCardClassName(index)}
            key={`${image}-${index}`}
            style={{ animationDelay: `${0.08 * (index % images.length)}s` }}
          >
            <img src={image} alt="" loading="lazy" />
          </figure>
        ))}
      </div>
    </div>
  );
}
