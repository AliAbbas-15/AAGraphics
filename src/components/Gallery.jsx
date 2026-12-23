import { useEffect, useState } from "react";
import content from "../data/content.json";

const { images } = content;
const PER_PAGE = 6;
const local = (name) => import.meta.env.BASE_URL + "img/" + name + ".webp";

function Picture({ i, size, ...props }) {
  return (
    <img {...props} src={local(size + "-" + (i + 1))} alt={"My Project " + (i + 1)} decoding="async"
         onError={(e) => {
           e.currentTarget.onerror = null;
           if (e.currentTarget.src !== images[i]) e.currentTarget.src = images[i];
         }} />
  );
}

export default function Gallery() {
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(null);
  const [zoom, setZoom] = useState(false);

  const pages = Math.ceil(images.length / PER_PAGE);
  const start = page * PER_PAGE;
  const show = (i) => { setOpen(i); setZoom(false); };
  const move = (step) => show((open + step + images.length) % images.length);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") show(null);
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <section id="my-projects" className="section">
      <h2>My Projects</h2>

      <div className="grid">
        {images.slice(start, start + PER_PAGE).map((url, n) => (
          <button key={url} onClick={() => show(start + n)}>
            <Picture i={start + n} size="t" />
          </button>
        ))}
      </div>

      <div className="pager">
        <button onClick={() => setPage(page - 1)} disabled={page === 0}>‹ Prev</button>
        <span>{page + 1} / {pages}</span>
        <button onClick={() => setPage(page + 1)} disabled={page === pages - 1}>Next ›</button>
      </div>

      {open !== null && (
        <div className="lightbox">
          <div className={zoom ? "stage zoom" : "stage"}>
            <Picture key={open} i={open} size="f" onClick={() => setZoom(!zoom)} />
          </div>
          <button className="close" aria-label="Close" onClick={() => show(null)}>×</button>
          <button className="prev" aria-label="Previous" onClick={() => move(-1)}>‹</button>
          <button className="next" aria-label="Next" onClick={() => move(1)}>›</button>
        </div>
      )}
    </section>
  );
}