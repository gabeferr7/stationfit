"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { TESTIMONIALS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Depoimentos() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" }, []);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  return (
    <section className="bg-brand-gray-dark py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-yellow">
              Depoimentos
            </p>
            <h2 className="mt-3 max-w-2xl font-heading text-5xl leading-[0.95] tracking-wide text-white sm:text-6xl">
              QUEM TREINA, APROVA
            </h2>
          </div>
          <div className="flex gap-3">
            <button
              onClick={scrollPrev}
              aria-label="Depoimento anterior"
              className="flex size-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-brand-yellow hover:text-brand-yellow"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              onClick={scrollNext}
              aria-label="Próximo depoimento"
              className="flex size-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-brand-yellow hover:text-brand-yellow"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        </Reveal>

        <div className="mt-12 overflow-hidden" ref={emblaRef}>
          <div className="-ml-6 flex">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="min-w-0 shrink-0 grow-0 basis-full pl-6 sm:basis-1/2 lg:basis-1/3"
              >
                <div className="flex h-full flex-col rounded-lg border border-white/10 bg-brand-black p-8">
                  <Quote className="size-8 text-brand-yellow/40" />
                  <div className="mt-4 flex gap-1">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="size-4 fill-brand-yellow text-brand-yellow" />
                    ))}
                  </div>
                  <p className="mt-4 flex-1 text-white/80">&ldquo;{t.quote}&rdquo;</p>
                  <div className="mt-6 border-t border-white/10 pt-4">
                    <p className="font-heading text-xl tracking-wide text-white">{t.name}</p>
                    <p className="text-sm text-white/50">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex justify-center gap-2">
          {TESTIMONIALS.map((t, i) => (
            <button
              key={t.name}
              aria-label={`Ir para depoimento ${i + 1}`}
              onClick={() => emblaApi?.scrollTo(i)}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                selectedIndex === i ? "w-8 bg-brand-yellow" : "w-1.5 bg-white/20"
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
