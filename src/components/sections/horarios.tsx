"use client";

import { Clock } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { AULAS_COLETIVAS, OPENING_HOURS, WEEKLY_SCHEDULE } from "@/lib/constants";

export function Horarios() {
  return (
    <section id="horarios" className="bg-brand-black py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-yellow">
            Aulas Coletivas
          </p>
          <h2 className="mt-3 max-w-2xl font-heading text-5xl leading-[0.95] tracking-wide text-white sm:text-6xl">
            HORÁRIOS PARA TODA A SEMANA
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {AULAS_COLETIVAS.map((aula, i) => (
            <Reveal key={aula.name} delay={i * 0.06}>
              <div className="flex items-start gap-4 rounded-lg border border-white/10 bg-brand-gray-dark p-6 transition-colors hover:border-brand-yellow/50">
                <span className="mt-1 rounded-md bg-brand-yellow px-3 py-1 font-heading text-sm tracking-wide text-brand-black">
                  {aula.name}
                </span>
                <p className="text-sm leading-relaxed text-white/70">{aula.schedule}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-14 overflow-x-auto">
          <table className="w-full min-w-[640px] border-separate border-spacing-0 overflow-hidden rounded-lg">
            <thead>
              <tr className="bg-brand-yellow text-brand-black">
                <th className="p-4 text-left font-heading text-lg tracking-wide">Hora</th>
                {WEEKLY_SCHEDULE.days.map((day) => (
                  <th key={day} className="p-4 text-left font-heading text-lg tracking-wide">
                    {day}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {WEEKLY_SCHEDULE.hours.map((hour, rowIdx) => (
                <tr key={hour} className={rowIdx % 2 === 0 ? "bg-brand-gray-dark" : "bg-black/40"}>
                  <td className="p-4 text-sm font-semibold text-brand-yellow">{hour}</td>
                  {WEEKLY_SCHEDULE.rows[rowIdx].map((cell, colIdx) => (
                    <td key={colIdx} className="p-4 text-sm text-white/80">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3">
          <Reveal className="sm:col-span-3">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-yellow">
              Funcionamento
            </p>
          </Reveal>
          {OPENING_HOURS.map((item, i) => (
            <Reveal key={item.label} delay={i * 0.08}>
              <div className="flex h-full flex-col items-start gap-3 rounded-lg border border-white/10 bg-brand-gray-dark p-7">
                <span className="flex size-11 items-center justify-center rounded-full bg-brand-yellow/10 text-brand-yellow">
                  <Clock className="size-5" />
                </span>
                <h3 className="font-heading text-2xl tracking-wide text-white">
                  {item.label}
                </h3>
                <p className="text-white/70">{item.time}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
