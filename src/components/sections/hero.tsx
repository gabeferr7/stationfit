"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { buildWhatsappUrl } from "@/lib/constants";
import { useEnrollment } from "@/components/enrollment-provider";

const STATS = [
  { value: "+6.400", label: "Seguidores" },
  { value: "6+", label: "Modalidades" },
  { value: "7 dias", label: "Segunda a Domingo" },
];

export function Hero() {
  const { openEnrollment } = useEnrollment();

  return (
    <section
      id="top"
      className="relative flex h-[100svh] min-h-[640px] w-full items-center overflow-hidden bg-brand-black"
    >
      <Image
        src="/images/hero.jpg"
        alt="Aluno treinando com iluminação dramática na academia StationFit"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[65%_20%] opacity-80"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/70 to-brand-black/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-brand-black/90 via-brand-black/30 to-transparent" />
      <div className="bg-noise absolute inset-0" />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col px-5 pt-16 lg:px-8">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.3em] text-brand-yellow"
        >
          <span className="h-px w-8 bg-brand-yellow" />
          Academia StationFit · Centro, BH
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="max-w-4xl font-heading text-[15vw] leading-[0.95] tracking-wide text-white sm:text-7xl lg:text-8xl"
        >
          TRANSFORME SEU CORPO.
          <br />
          <span className="text-brand-yellow">EVOLUA TODOS OS DIAS.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 max-w-xl text-base text-white/80 sm:text-lg"
        >
          Musculação, Muay Thai, Fit Dance e Ciclismo Indoor em um ambiente
          preparado para transformar resultados.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-9 flex flex-col gap-4 sm:flex-row"
        >
          <Button
            size="lg"
            onClick={() => openEnrollment()}
            className="h-14 rounded-md bg-brand-yellow px-8 text-base font-bold uppercase tracking-wide text-brand-black hover:bg-brand-yellow/90"
          >
            Agendar Aula Experimental
          </Button>
          <Button
            render={
              <a
                href={buildWhatsappUrl(
                  "Olá! Vim pelo site e quero mais informações da StationFit."
                )}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
            nativeButton={false}
            size="lg"
            variant="outline"
            className="h-14 rounded-md border-white/30 bg-white/5 px-8 text-base font-bold uppercase tracking-wide text-white backdrop-blur-sm hover:bg-white/10 hover:text-white"
          >
            Falar no WhatsApp
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-8 grid max-w-lg grid-cols-3 gap-4 border-t border-white/15 pt-5 sm:mt-16 sm:gap-6 sm:pt-6"
        >
          {STATS.map((stat) => (
            <div key={stat.label}>
              <p className="font-heading text-3xl text-white sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs uppercase tracking-wide text-white/60">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { duration: 1, delay: 1 },
          y: { duration: 1.8, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/60 sm:flex"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Role para baixo</span>
        <ChevronDown className="size-5" />
      </motion.div>
    </section>
  );
}
