"use client";

import { Check } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { PLANS } from "@/lib/constants";
import { useEnrollment } from "@/components/enrollment-provider";
import { cn } from "@/lib/utils";

export function Planos() {
  const { openEnrollment } = useEnrollment();

  return (
    <section id="planos" className="bg-brand-gray-dark py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-yellow">
            Planos
          </p>
          <h2 className="mt-3 max-w-2xl font-heading text-5xl leading-[0.95] tracking-wide text-white sm:text-6xl">
            ESCOLHA SEU PLANO E MATRICULE-SE
          </h2>
          <p className="mt-4 max-w-xl text-white/60">
            Matrícula 100% online: escolha o plano, preencha seus dados e
            finalize direto pelo WhatsApp com nossa equipe.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((plan, i) => (
            <Reveal key={plan.id} delay={i * 0.1} className="h-full">
              <div
                className={cn(
                  "flex h-full flex-col rounded-lg border p-7 transition-transform duration-300 hover:-translate-y-2",
                  plan.highlight
                    ? "border-brand-yellow bg-brand-black shadow-[0_0_40px_rgba(255,212,0,0.15)]"
                    : "border-white/10 bg-brand-black"
                )}
              >
                {plan.highlight && (
                  <span className="mb-4 w-fit rounded-full bg-brand-yellow px-3 py-1 text-xs font-bold uppercase tracking-wide text-brand-black">
                    Mais Popular
                  </span>
                )}
                <h3 className="font-heading text-3xl tracking-wide text-white">
                  {plan.name}
                </h3>

                <div className="mt-4 flex items-baseline gap-1">
                  {plan.installments && (
                    <span className="text-sm text-white/50">{plan.installments}</span>
                  )}
                  <span className="font-heading text-4xl text-brand-yellow">
                    R$ {plan.price}
                  </span>
                </div>
                {"priceCash" in plan && plan.priceCash && (
                  <p className="mt-1 text-sm text-white/50">
                    ou R$ {plan.priceCash} à vista (7% off)
                  </p>
                )}

                <ul className="mt-6 flex-1 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-white/70">
                      <Check className="mt-0.5 size-4 shrink-0 text-brand-yellow" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button
                  onClick={() => openEnrollment(plan.id)}
                  className={cn(
                    "mt-8 h-12 w-full font-semibold uppercase tracking-wide",
                    plan.highlight
                      ? "bg-brand-yellow text-brand-black hover:bg-brand-yellow/90"
                      : "bg-white/10 text-white hover:bg-brand-yellow hover:text-brand-black"
                  )}
                >
                  Quero conhecer
                </Button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
