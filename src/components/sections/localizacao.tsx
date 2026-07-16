"use client";

import { MapPin, Navigation, Clock } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { SITE, OPENING_HOURS } from "@/lib/constants";

export function Localizacao() {
  return (
    <section id="localizacao" className="bg-brand-black py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-yellow">
            Localização
          </p>
          <h2 className="mt-3 max-w-2xl font-heading text-5xl leading-[0.95] tracking-wide text-white sm:text-6xl">
            VENHA NOS CONHECER
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-5">
          <Reveal variant="left" className="lg:col-span-2">
            <div className="flex h-full flex-col justify-between gap-8 rounded-lg border border-white/10 bg-brand-gray-dark p-8">
              <div>
                <span className="flex size-12 items-center justify-center rounded-full bg-brand-yellow/10 text-brand-yellow">
                  <MapPin className="size-6" />
                </span>
                <h3 className="mt-5 font-heading text-2xl tracking-wide text-white">
                  Endereço
                </h3>
                <p className="mt-2 text-white/70">
                  {SITE.address.street}
                  <br />
                  {SITE.address.neighborhood}
                  <br />
                  {SITE.address.city}
                </p>
              </div>

              <div className="border-t border-white/10 pt-6">
                <span className="flex size-12 items-center justify-center rounded-full bg-brand-yellow/10 text-brand-yellow">
                  <Clock className="size-6" />
                </span>
                <h3 className="mt-5 font-heading text-2xl tracking-wide text-white">
                  Funcionamento
                </h3>
                <ul className="mt-2 space-y-1 text-white/70">
                  {OPENING_HOURS.map((item) => (
                    <li key={item.label} className="flex justify-between gap-4 text-sm">
                      <span>{item.label}</span>
                      <span className="text-white/50">{item.time}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button
                render={
                  <a href={SITE.mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" />
                }
                nativeButton={false}
                className="h-12 w-full bg-brand-yellow font-semibold uppercase tracking-wide text-brand-black hover:bg-brand-yellow/90"
              >
                <Navigation className="size-4" />
                Como chegar
              </Button>
            </div>
          </Reveal>

          <Reveal variant="right" className="lg:col-span-3">
            <div className="h-full min-h-[420px] overflow-hidden rounded-lg border border-white/10 grayscale-[30%] transition-all duration-500 hover:grayscale-0">
              <iframe
                title="Mapa de localização da StationFit"
                src={SITE.mapsEmbedSrc}
                width="100%"
                height="100%"
                style={{ minHeight: 420, border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
