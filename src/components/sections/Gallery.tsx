import type { GalleryImage } from "@/lib/types";

export default function Gallery({ images }: { images: GalleryImage[] }) {
  if (images.length === 0) return null;

  return (
    <section id="gallery" className="topo-section" aria-label="Photo gallery">
      <div className="mx-auto max-w-[1100px] px-6 pb-28 pt-24">
        <p className="font-label text-[11px] font-semibold uppercase tracking-[0.4em] text-[var(--gold)]">
          Gallery
        </p>
        <h2 className="title-shimmer mt-3 font-serif text-4xl font-bold md:text-5xl">
          Mga Sandali
        </h2>
        <p className="mt-4 max-w-2xl font-quote text-xl italic text-[var(--muted)]">
          Mga larawan mula sa mga gawain at karanasan sa akademiko.
        </p>

        <div className="mt-12 columns-2 gap-5 md:columns-3">
          {images.map((image, i) => (
            <figure key={image.id} className="group mb-5 break-inside-avoid">
              <div className="overflow-hidden rounded-md border border-[var(--surface-border)] bg-[var(--surface-strong)] shadow-[0_14px_34px_-22px_rgba(41,33,25,0.5)]">
                <img
                  src={image.src ?? "/gallery-1.jpeg"}
                  alt={image.caption || "Gallery photo"}
                  loading={i < 3 ? "eager" : "lazy"}
                  className="w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              {image.caption ? (
                <figcaption className="mt-2 font-quote text-base italic text-[var(--fg-soft)]">
                  {image.caption}
                </figcaption>
              ) : null}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
