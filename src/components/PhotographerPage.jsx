import React from "react";
import { Layout } from "./Layout.jsx";
import { VideoPreviewPlayer } from "./VideoPreviewPlayer.jsx";

function SectionTitle({ title, subtitle }) {
  return (
    <div className="section-heading">
      <h2>{title}</h2>
      {subtitle ? <p>{subtitle}</p> : null}
    </div>
  );
}

export function PhotographerPage({ photographer }) {
  const galleryPhotos = (photographer.photos || []).filter((photo) => {
    const src = photo.src || "";
    return src.includes("/photos/") || src.includes("/img/");
  });

  const hasGalleryPhotos = galleryPhotos.length > 0;
  const hasVideos = (photographer.videos || []).length > 0;

  return (
    <Layout current="photographers">
      <section className="detail-hero" data-reveal>
        <img
          src={photographer.cover || photographer.avatar}
          alt={photographer.name}
          className="detail-cover"
        />

        <div className="detail-meta">
          <p className="eyebrow">{photographer.englishName || "Photographer Profile"}</p>
          <h1>{photographer.name}</h1>
          <p className="detail-role">{photographer.role}</p>
          <p className="detail-credentials">
            {[photographer.education, photographer.experience].filter(Boolean).join(" / ")}
          </p>
          <p className="detail-copy">{photographer.bio || photographer.philosophy}</p>

          {photographer.businessAreas?.length ? (
            <ul className="tag-list">
              {photographer.businessAreas.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : null}

        </div>
      </section>

      {photographer.awards?.length ? (
        <section className="detail-section" data-reveal>
          <SectionTitle title="AWARDS" subtitle="获奖经历与专业认可" />
          <ul className="detail-awards detail-awards-block">
            {photographer.awards.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="detail-section" data-reveal>
        <SectionTitle title="WORKS" subtitle="精选作品与合作项目" />
        <div className="works-list">
          {photographer.works.map((work, index) => (
            <article className="work-item" key={`${work.title}-${index}`}>
              <span className="work-index">{String(index + 1).padStart(2, "0")}</span>
              <div className="work-body">
                {work.url ? (
                  <div className="work-link-row">
                    <a href={work.url} target="_blank" rel="noopener noreferrer">
                      {work.title}
                    </a>
                    <span className="external-mark">External</span>
                  </div>
                ) : (
                  <h3>{work.title}</h3>
                )}
                {work.description ? <p>{work.description}</p> : null}
              </div>
            </article>
          ))}
        </div>
      </section>

      {hasGalleryPhotos ? (
        <section className="detail-section" data-reveal>
          <SectionTitle title="PHOTOS" subtitle="图片作品与人物画廊" />
          <div className="photo-grid">
            {galleryPhotos.map((photo, index) => (
              <figure className="photo-card" key={photo.src || index}>
                <img src={photo.src} alt={photo.title || photographer.name} loading="lazy" />
                {photo.title ? <figcaption>{photo.title}</figcaption> : null}
              </figure>
            ))}
          </div>
        </section>
      ) : null}

      {hasVideos ? (
        <section className="detail-section" data-reveal>
          <SectionTitle title="VIDEOS" subtitle="代表视频作品" />
          <div className="media-grid video-grid">
            {photographer.videos.map((videoItem) => (
              <article className="media-card" key={videoItem.src}>
                <VideoPreviewPlayer
                  src={videoItem.src}
                  poster={videoItem.poster}
                  title={videoItem.title}
                />
                <p>{videoItem.title}</p>
                <a
                  className="inline-link"
                  href={videoItem.src}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  打开视频
                </a>
              </article>
            ))}
          </div>
        </section>
      ) : null}
    </Layout>
  );
}
