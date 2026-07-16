"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsappUrl } from "@/lib/constants";

export function WhatsAppFloat() {
  return (
    <a
      href={buildWhatsappUrl("Olá! Vim pelo site e quero mais informações da StationFit.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="group fixed bottom-6 right-5 z-50 flex size-14 items-center justify-center rounded-full bg-[#25D366] shadow-[0_6px_24px_rgba(0,0,0,0.4)] transition-transform hover:scale-110 sm:bottom-8 sm:right-8"
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-40 group-hover:opacity-60" />
      <MessageCircle className="relative size-7 fill-white text-white" />
    </a>
  );
}
