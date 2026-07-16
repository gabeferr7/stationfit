"use client";

import {
  Dumbbell,
  Snowflake,
  GraduationCap,
  HeartHandshake,
  Building2,
  Sparkles,
} from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { DIFERENCIAIS } from "@/lib/constants";

const ICONS = [Dumbbell, Snowflake, GraduationCap, HeartHandshake, Building2, Sparkles];

export function Diferenciais() {
  return (
    <section id="diferenciais" className="relative overflow-hidden bg-brand-gray-dark py-24 sm:py-32">
      <div className="pointer-events-none absolute -right-40 -top-40 size-96 rounded-full bg-brand-yellow/10 blur-3xl" />
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-yellow">
            Diferenciais
          </p>
          <h2 className="mt-3 max-w-2xl font-heading text-5xl leading-[0.95] tracking-wide text-white sm:text-6xl">
            POR QUE ESCOLHER A STATIONFIT?
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-lg bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {DIFERENCIAIS.map((item, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <Reveal key={item.title} delay={i * 0.08} className="h-full">
                <div className="group flex h-full flex-col gap-4 bg-brand-gray-dark p-8 transition-colors duration-300 hover:bg-black/40">
                  <span className="flex size-12 items-center justify-center rounded-md bg-brand-yellow/10 text-brand-yellow transition-transform duration-300 group-hover:scale-110">
                    <Icon className="size-6" />
                  </span>
                  <h3 className="font-heading text-2xl tracking-wide text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-white/60">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
