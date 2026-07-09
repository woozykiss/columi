import React from "react";
import { Layout } from "./Layout.jsx";
import { homepageImages } from "../data/homepage.js";
import { HomeHero } from "./HomeHero.jsx";

export function HomePage({ photographers }) {
  return (
    <Layout current="home">
      <HomeHero images={homepageImages} />

      <section className="content-section" id="photographers" data-reveal>
        <div className="section-heading">
          <h2>Featured Photographers</h2>
          <p>精选摄影师资料、人物图像与代表作品入口。</p>
        </div>

        <div className="photographer-grid">
          {photographers.map((photographer) => (
            <article className="photographer-card" key={photographer.id}>
              <img src={photographer.avatar} alt={photographer.name} loading="lazy" />
              <div className="card-meta">
                <h2>{photographer.name}</h2>
                <p className="card-subtitle">{photographer.role}</p>
                <p className="card-intro">{photographer.bio || photographer.philosophy}</p>
                <div className="card-actions">
                  <a href={`/photographer.html?id=${photographer.id}`}>查看作品</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </Layout>
  );
}
