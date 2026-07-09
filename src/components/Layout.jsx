import React, { useEffect } from "react";

export function Layout({ current = "photographers", children }) {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll("[data-reveal]"));
    if (!nodes.length) {
      return undefined;
    }

    const revealNode = (node) => {
      node.classList.add("is-visible");
      if (observer) {
        observer.unobserve(node);
      }
    };

    const revealInViewport = () => {
      const viewportHeight = window.innerHeight || document.documentElement.clientHeight;

      nodes.forEach((node) => {
        if (node.classList.contains("is-visible")) {
          return;
        }

        const rect = node.getBoundingClientRect();
        const entersViewport = rect.top <= viewportHeight * 0.92 && rect.bottom >= viewportHeight * 0.08;

        if (entersViewport) {
          revealNode(node);
        }
      });
    };

    let rafId = 0;
    const scheduleRevealCheck = () => {
      if (rafId) {
        return;
      }

      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        revealInViewport();
      });
    };

    let observer;

    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              revealNode(entry.target);
            }
          });
        },
        { threshold: 0.02, rootMargin: "0px 0px -10% 0px" }
      );

      nodes.forEach((node) => observer.observe(node));
    }

    revealInViewport();
    window.addEventListener("scroll", scheduleRevealCheck, { passive: true });
    window.addEventListener("touchmove", scheduleRevealCheck, { passive: true });
    window.addEventListener("resize", scheduleRevealCheck, { passive: true });
    window.addEventListener("orientationchange", scheduleRevealCheck, { passive: true });

    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      if (observer) {
        observer.disconnect();
      }
      window.removeEventListener("scroll", scheduleRevealCheck);
      window.removeEventListener("touchmove", scheduleRevealCheck);
      window.removeEventListener("resize", scheduleRevealCheck);
      window.removeEventListener("orientationchange", scheduleRevealCheck);
    };
  }, []);

  return (
    <>
      <header className="site-header">
        <a className="brand" href="/index.html">
          <img src="/materials/logo/logo.png" alt="偕光映画 Logo" />
          <span>偕光映画</span>
        </a>
        <nav className="site-nav">
          <a href="/index.html" aria-current={current === "home" ? "page" : undefined}>
            Home
          </a>
          <a
            href="/index.html#photographers"
            aria-current={current === "photographers" ? "page" : undefined}
          >
            Photographers
          </a>
        </nav>
      </header>

      <main className="page-shell page-enter">{children}</main>
    </>
  );
}
