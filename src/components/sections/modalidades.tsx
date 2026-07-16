"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { MODALIDADES } from "@/lib/constants";
import { useEnrollment } from "@/components/enrollment-provider";

export function Modalidades() {
  const { openEnrollment } = useEnrollment();

  return (
    <section id="modalidades" className="bg-brand-black py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-yellow">
            Nossas Modalidades
          </p>
          <h2 className="mt-3 max-w-2xl font-heading text-5xl leading-[0.95] tracking-wide text-white sm:text-6xl">
            TREINE DO SEU JEITO
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {MODALIDADES.map((mod, i) => (
            <Reveal key={mod.slug} delay={i * 0.1} variant="scale">
              <button
                onClick={() => openEnrollment()}
                className="group relative block h-[420px] w-full overflow-hidden rounded-lg bg-brand-gray-dark text-left"
              >
                <Image
                  src={mod.image}
                  alt={`Aluno praticando ${mod.name} na StationFit`}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/40 to-transparent transition-opacity duration-500 group-hover:from-brand-black/95" />

                <div className="absolute inset-x-0 bottom-0 flex flex-col p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="font-heading text-3xl tracking-wide text-white">
                      {mod.name}
                    </h3>
                    <span className="flex size-9 items-center justify-center rounded-full border border-white/30 text-white transition-all duration-300 group-hover:border-brand-yellow group-hover:bg-brand-yellow group-hover:text-brand-black">
                      <ArrowUpRight className="size-4" />
                    </span>
                  </div>
                  <p className="mt-2 max-h-0 overflow-hidden text-sm leading-relaxed text-white/70 opacity-0 transition-all duration-500 ease-out group-hover:mt-3 group-hover:max-h-32 group-hover:opacity-100">
                    {mod.description}
                  </p>
                </div>

                <div className="absolute left-6 top-6 h-1 w-8 origin-left scale-x-0 bg-brand-yellow transition-transform duration-500 group-hover:scale-x-100" />
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
