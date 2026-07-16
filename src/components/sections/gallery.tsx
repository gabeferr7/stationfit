"use client";

import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import { GALLERY_IMAGES } from "@/lib/constants";

const SPANS = [
  "row-span-2",
  "row-span-3",
  "row-span-2",
  "row-span-3",
  "row-span-3",
  "row-span-2",
  "row-span-2",
  "row-span-3",
];

export function Gallery() {
  return (
    <section id="galeria" className="bg-brand-black py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-yellow">
            Galeria
          </p>
          <h2 className="mt-3 max-w-2xl font-heading text-5xl leading-[0.95] tracking-wide text-white sm:text-6xl">
            NOSSO AMBIENTE, NOSSA ENERGIA
          </h2>
        </Reveal>

        <div className="mt-14 grid auto-rows-[110px] grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {GALLERY_IMAGES.map((img, i) => (
            <Reveal
              key={img.src}
              delay={(i % 4) * 0.08}
              variant="scale"
              className={SPANS[i % SPANS.length]}
            >
              <div className="group relative h-full w-full overflow-hidden rounded-lg">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 translate-y-3 p-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="text-xs font-medium uppercase tracking-wide text-white/90">
                    StationFit
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
