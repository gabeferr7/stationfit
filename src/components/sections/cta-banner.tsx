"use client";

import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { buildWhatsappUrl } from "@/lib/constants";
import { useEnrollment } from "@/components/enrollment-provider";

export function CtaBanner() {
  const { openEnrollment } = useEnrollment();

  return (
    <section className="relative overflow-hidden bg-brand-yellow py-20">
      <div className="pointer-events-none absolute inset-0 opacity-[0.06]">
        <div className="h-full w-full bg-[repeating-linear-gradient(45deg,#000_0,#000_2px,transparent_2px,transparent_14px)]" />
      </div>
      <Reveal className="relative mx-auto flex max-w-4xl flex-col items-center gap-6 px-5 text-center">
        <h2 className="font-heading text-5xl leading-[0.95] tracking-wide text-brand-black sm:text-6xl">
          SUA EVOLUÇÃO COMEÇA HOJE
        </h2>
        <p className="max-w-lg text-brand-black/70">
          Agende agora sua aula experimental gratuita e sinta na pele a
          estrutura que vai transformar seus resultados.
        </p>
        <div className="mt-2 flex flex-col gap-4 sm:flex-row">
          <Button
            size="lg"
            onClick={() => openEnrollment()}
            className="h-14 rounded-md bg-brand-black px-8 text-base font-bold uppercase tracking-wide text-white hover:bg-black"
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
            className="h-14 rounded-md border-brand-black/30 bg-transparent px-8 text-base font-bold uppercase tracking-wide text-brand-black hover:bg-brand-black/10"
          >
            Falar no WhatsApp
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
