import React from "react";
import { HeroCarousel } from "./HeroCarousel.jsx";

export function HomeHero({ images }) {
  return (
    <section className="hero hero-home">
      <div className="hero-copy-stack" data-reveal>
        <p className="eyebrow">PHOTOGRAPHERS / VISUAL TEAM</p>
        <h1>偕光映画</h1>
        <h1>COLUMI STUDIO</h1>
        <h2 className="hero-subtitle">我们的摄影师团队</h2>
        <p className="hero-copy">
          从活动影像到商业短片，从品牌宣传到音乐现场，我们以稳定的制作经验与审美控制，为不同项目提供专业视觉支持。
        </p>
      </div>

      <HeroCarousel images={images} />
    </section>
  );
}
