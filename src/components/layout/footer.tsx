import Link from "next/link";
import { MapPin, MessageCircle, Clock } from "lucide-react";
import { SITE, OPENING_HOURS, buildWhatsappUrl } from "@/lib/constants";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37a4 4 0 1 1-7.914 1.174A4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-brand-black pt-16">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="#top" className="font-heading text-3xl tracking-wider text-white">
              STATION<span className="text-brand-yellow">FIT</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-white/60">
              Energia, performance e comunidade no coração de Belo Horizonte.
            </p>
          </div>

          <div>
            <h3 className="font-heading text-lg tracking-wide text-white">Contato</h3>
            <ul className="mt-4 space-y-3 text-sm text-white/60">
              <li>
                <a
                  href={buildWhatsappUrl(
                    "Olá! Vim pelo site e quero mais informações da StationFit."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 transition-colors hover:text-brand-yellow"
                >
                  <MessageCircle className="size-4" />
                  {SITE.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={SITE.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 transition-colors hover:text-brand-yellow"
                >
                  <InstagramIcon className="size-4" />
                  {SITE.instagramHandle}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-lg tracking-wide text-white">Endereço</h3>
            <p className="mt-4 flex items-start gap-2 text-sm text-white/60">
              <MapPin className="mt-0.5 size-4 shrink-0" />
              {SITE.address.street} - {SITE.address.neighborhood}
              <br />
              {SITE.address.city}
            </p>
          </div>

          <div>
            <h3 className="font-heading text-lg tracking-wide text-white">Horários</h3>
            <ul className="mt-4 space-y-2 text-sm text-white/60">
              {OPENING_HOURS.map((item) => (
                <li key={item.label} className="flex items-start gap-2">
                  <Clock className="mt-0.5 size-4 shrink-0" />
                  <span>
                    {item.label}: {item.time}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 py-8 text-xs text-white/40 sm:flex-row">
          <p>
            &copy; {year} StationFit. Todos os direitos reservados.
          </p>
          <p>Av. Amazonas, 687 · Centro · Belo Horizonte - MG</p>
        </div>
      </div>
    </footer>
  );
}
