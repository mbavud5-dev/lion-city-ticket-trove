import { useEffect, useLayoutEffect, useRef, useState } from "react";

import { A } from "@/components/site/common";
import { BANNERS, type Banner } from "@/lib/site-data";

export function BannerCarousel() {
  const count = BANNERS.length;
  const [mounted, setMounted] = useState(false);
  // Position in the rendered list: once mounted it is [last clone, ...slides, first clone].
  const [pos, setPos] = useState(0);
  const [animate, setAnimate] = useState(false);
  const [offset, setOffset] = useState<number | null>(null);
  const [resizeTick, setResizeTick] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [narrow, setNarrow] = useState(false);
  const outerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    setPos(1);
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const query = window.matchMedia("(max-width: 767px)");
    const update = () => setNarrow(query.matches);
    update();
    query.addEventListener("change", update);
    const outer = outerRef.current;
    const observer = new ResizeObserver(() => setResizeTick((tick) => tick + 1));
    if (outer) observer.observe(outer);
    return () => {
      query.removeEventListener("change", update);
      observer.disconnect();
    };
  }, []);

  useLayoutEffect(() => {
    if (!mounted) return;
    const item = stageRef.current?.children[pos];
    if (item instanceof HTMLElement) setOffset(item.offsetLeft + item.offsetWidth / 2);
  }, [mounted, pos, resizeTick]);

  useEffect(() => {
    if (!playing || hovered || !mounted) return;
    const id = setInterval(() => {
      setAnimate(true);
      setPos((p) => Math.min(p + 1, count + 1));
    }, 5000);
    return () => clearInterval(id);
  }, [playing, hovered, mounted, count]);

  const go = (next: number) => {
    setAnimate(true);
    setPos(Math.max(0, Math.min(next, count + 1)));
  };

  const settle = () => {
    if (pos === 0) {
      setAnimate(false);
      setPos(count);
    } else if (pos === count + 1) {
      setAnimate(false);
      setPos(1);
    }
  };

  const slides = mounted
    ? [BANNERS[count - 1], ...BANNERS, BANNERS[0]].filter((b): b is Banner => b !== undefined)
    : BANNERS;
  const current = mounted ? (pos - 1 + count) % count : 0;

  return (
    <div
      id="ad"
      className="owl-carousel owl-banner owl-theme owl-loaded owl-drag"
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured events"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="owl-stage-outer" ref={outerRef}>
        <div
          className={
            "owl-stage" +
            (offset === null
              ? " -translate-x-[calc(50vw-20px)] md:-translate-x-[360px] lg:-translate-x-[440px] min-[1600px]:-translate-x-[569.5px]"
              : "")
          }
          ref={stageRef}
          onTransitionEnd={(event) => {
            if (event.target === event.currentTarget) settle();
          }}
          style={{
            display: "flex",
            width: "max-content",
            marginLeft: "50%",
            transition: animate ? "transform 0.3s ease" : "none",
            ...(offset === null ? {} : { transform: `translate3d(${-offset}px, 0px, 0px)` }),
          }}
        >
          {slides.map((banner, i) => {
            const isCurrent = mounted ? i === pos : i === 0;
            const isClone = mounted && (i === 0 || i === count + 1);
            const near = mounted ? Math.abs(i - pos) <= 1 : i <= 1;
            return (
              <div
                key={(isClone ? "clone-" : "") + i}
                className={
                  "owl-item max-md:w-[calc(100vw-40px)]" + (isCurrent ? " active center" : "")
                }
                style={{ marginRight: 10, float: "none", flex: "none" }}
                aria-hidden={isCurrent ? undefined : true}
              >
                <div>
                  <A
                    className="visible-desktop"
                    href={banner.href}
                    title={banner.title}
                    tabIndex={isCurrent ? undefined : -1}
                  >
                    <img
                      src={banner.desktop.src}
                      width={banner.desktop.w}
                      height={banner.desktop.h}
                      style={{ height: "auto" }}
                      alt={banner.title}
                      loading={near ? "eager" : "lazy"}
                      fetchPriority={isCurrent ? "high" : "low"}
                    />
                  </A>
                  <A
                    className="hidden-desktop"
                    href={banner.href}
                    title={banner.title}
                    tabIndex={isCurrent ? undefined : -1}
                  >
                    <img
                      src={banner.mobile.src}
                      width={banner.mobile.w}
                      height={banner.mobile.h}
                      style={{ height: "auto" }}
                      alt={banner.title}
                      loading={near ? "eager" : "lazy"}
                      fetchPriority={isCurrent ? "high" : "low"}
                    />
                  </A>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className={"owl-nav" + (narrow ? " disabled" : "")}>
        <button
          type="button"
          role="presentation"
          className="owl-prev"
          aria-label="Previous banner"
          style={{ opacity: hovered ? 1 : 0.3 }}
          onClick={() => go(pos - 1)}
        >
          <span />
        </button>
        <button
          type="button"
          role="presentation"
          className="owl-next"
          aria-label="Next banner"
          style={{ opacity: hovered ? 1 : 0.3 }}
          onClick={() => go(pos + 1)}
        >
          <span />
        </button>
      </div>
      <div className="owl-dots">
        {BANNERS.map((banner, i) => (
          <button
            key={banner.href}
            type="button"
            className={"owl-dot" + (i === current ? " active" : "")}
            aria-label={`Go to banner ${i + 1}`}
            aria-current={i === current ? "true" : undefined}
            onClick={() => go(i + 1)}
          >
            <span />
          </button>
        ))}
      </div>
      <button
        type="button"
        className="mx-auto mt-2 block text-sm underline"
        onClick={() => setPlaying((p) => !p)}
      >
        {playing ? "Pause banners" : "Play banners"}
      </button>
    </div>
  );
}
