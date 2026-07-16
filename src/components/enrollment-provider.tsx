"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { buildWhatsappUrl, MODALIDADES, PLANS } from "@/lib/constants";
import { CheckCircle2, Loader2 } from "lucide-react";

type EnrollmentContextValue = {
  openEnrollment: (planId?: string) => void;
};

const EnrollmentContext = createContext<EnrollmentContextValue | null>(null);

export function useEnrollment() {
  const ctx = useContext(EnrollmentContext);
  if (!ctx) {
    throw new Error("useEnrollment must be used within EnrollmentProvider");
  }
  return ctx;
}

type Status = "idle" | "submitting" | "done";

export function EnrollmentProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [planId, setPlanId] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [modalidade, setModalidade] = useState<string | null>(null);

  const openEnrollment = useCallback((initialPlanId?: string) => {
    setPlanId(initialPlanId ?? null);
    setStatus("idle");
    setOpen(true);
  }, []);

  const value = useMemo(() => ({ openEnrollment }), [openEnrollment]);

  function resetAndClose() {
    setOpen(false);
    setTimeout(() => {
      setStatus("idle");
      setName("");
      setPhone("");
      setModalidade(null);
      setPlanId(null);
    }, 300);
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");

    const plan = PLANS.find((p) => p.id === planId);
    const modalidadeLabel = MODALIDADES.find((m) => m.slug === modalidade)?.name;

    const lines = [
      `Olá! Quero me matricular na StationFit.`,
      `Nome: ${name}`,
      `Telefone: ${phone}`,
      modalidadeLabel ? `Modalidade de interesse: ${modalidadeLabel}` : null,
      plan ? `Plano de interesse: ${plan.name}` : null,
    ].filter(Boolean);

    const message = lines.join("\n");
    const url = buildWhatsappUrl(message);

    setTimeout(() => {
      window.open(url, "_blank", "noopener,noreferrer");
      setStatus("done");
    }, 500);
  }

  return (
    <EnrollmentContext.Provider value={value}>
      {children}
      <Dialog
        open={open}
        onOpenChange={(next) => {
          if (!next) resetAndClose();
          else setOpen(true);
        }}
      >
        <DialogContent className="border-white/10 bg-[#141414] text-white sm:max-w-md">
          {status === "done" ? (
            <div className="flex flex-col items-center gap-4 py-8 text-center">
              <CheckCircle2 className="size-14 text-brand-yellow" />
              <DialogTitle className="font-heading text-3xl tracking-wide">
                Quase lá!
              </DialogTitle>
              <DialogDescription className="text-white/70">
                Abrimos o WhatsApp com seus dados preenchidos. É só enviar a
                mensagem que nossa equipe fala com você em instantes.
              </DialogDescription>
              <Button
                onClick={resetAndClose}
                className="mt-2 bg-brand-yellow text-brand-black hover:bg-brand-yellow/90"
              >
                Fechar
              </Button>
            </div>
          ) : (
            <>
              <DialogHeader>
                <DialogTitle className="font-heading text-3xl tracking-wide text-white">
                  Agende sua aula experimental
                </DialogTitle>
                <DialogDescription className="text-white/70">
                  Preencha seus dados e fale direto com a nossa equipe pelo
                  WhatsApp para garantir sua vaga.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="name" className="text-white/80">
                    Nome completo
                  </Label>
                  <Input
                    id="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Como podemos te chamar?"
                    className="border-white/15 bg-white/5 text-white placeholder:text-white/40 focus-visible:ring-brand-yellow"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="phone" className="text-white/80">
                    WhatsApp
                  </Label>
                  <Input
                    id="phone"
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(31) 90000-0000"
                    className="border-white/15 bg-white/5 text-white placeholder:text-white/40 focus-visible:ring-brand-yellow"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label className="text-white/80">
                    Modalidade de interesse
                  </Label>
                  <Select value={modalidade} onValueChange={setModalidade}>
                    <SelectTrigger className="w-full border-white/15 bg-white/5 text-white data-[placeholder]:text-white/40">
                      <SelectValue placeholder="Selecione uma modalidade" />
                    </SelectTrigger>
                    <SelectContent className="border-white/10 bg-[#1c1c1c] text-white">
                      {MODALIDADES.map((m) => (
                        <SelectItem key={m.slug} value={m.slug}>
                          {m.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-col gap-2">
                  <Label className="text-white/80">Plano de interesse</Label>
                  <Select value={planId} onValueChange={setPlanId}>
                    <SelectTrigger className="w-full border-white/15 bg-white/5 text-white data-[placeholder]:text-white/40">
                      <SelectValue placeholder="Selecione um plano (opcional)" />
                    </SelectTrigger>
                    <SelectContent className="border-white/10 bg-[#1c1c1c] text-white">
                      {PLANS.map((p) => (
                        <SelectItem key={p.id} value={p.id}>
                          {p.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <Button
                  type="submit"
                  disabled={status === "submitting"}
                  className="mt-2 h-12 bg-brand-yellow text-base font-semibold text-brand-black hover:bg-brand-yellow/90"
                >
                  {status === "submitting" ? (
                    <Loader2 className="size-5 animate-spin" />
                  ) : (
                    "Enviar pelo WhatsApp"
                  )}
                </Button>
              </form>
            </>
          )}
        </DialogContent>
      </Dialog>
    </EnrollmentContext.Provider>
  );
}
