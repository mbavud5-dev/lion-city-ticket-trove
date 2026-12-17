import { useRef } from "react";

/** A text page (terms, purchase policy) with its Quick Links menu. The HTML is the site's own text. */
export function PolicyPage({ html }: { html: string }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <section className="mainContent clearfix staticContent faqContent">
      {/* eslint-disable-next-line jsx-a11y/no-static-element-interactions */}
      <div
        ref={ref}
        onClick={(event) => {
          if (!(event.target instanceof Element)) return;
          const toggle = event.target.closest("button.sidebar-heading");
          if (toggle) {
            const list = ref.current?.querySelector("#quickLinks");
            const open = list?.classList.toggle("show") ?? false;
            toggle.setAttribute("aria-expanded", String(open));
            return;
          }
          const link = event.target.closest('a[href^="#"]');
          const id = link?.getAttribute("href")?.slice(1);
          if (!link || !id) return;
          event.preventDefault();
          document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
          ref.current?.querySelector("#quickLinks")?.classList.remove("show");
        }}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </section>
  );
}
