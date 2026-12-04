import type { Content } from "@/lib/types";
import Reveal from "@/components/Reveal";

export default function Snapshots({ content }: { content: Content }) {
  const photos = content.gallery.filter((g) => g.src);

  if (photos.length === 0) return null;

  return (
    <div className="mx-auto max-w-[1100px] px-6 pb-28">
      <Reveal>
        <h2 className="text-center text-[32px] font-extrabold leading-tight text-white sm:text-[36px]">
          Snapshots
        </h2>
        <p className="mt-3 text-center text-sm text-white/50">
          A few favorite frames.
        </p>
      </Reveal>

      <div className="mt-10 flex gap-6 overflow-x-auto pb-4 pt-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {photos.map((photo, index) => (
          <Reveal
            key={photo.id}
            delay={Math.min(index * 0.1, 0.4)}
            className="group w-[240px] flex-none sm:w-[270px]"
          >
            <figure className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] shadow-[0_20px_40px_-22px_rgba(0,0,0,0.8)]">
              <div className="h-[300px] overflow-hidden">
                <img
                  src={photo.src as string}
                  alt={photo.caption || "Snapshot"}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                />
              </div>
              {photo.caption ? (
                <figcaption className="border-t border-white/5 px-4 py-3 text-xs font-medium text-white/60">
                  {photo.caption}
                </figcaption>
              ) : null}
            </figure>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
