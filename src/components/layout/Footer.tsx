import { NAV_LINKS, SITE_LINKS } from "../../data/posada";
import { GoogleG } from "../ui/GoogleG";
import { Icon } from "../ui/Icon";

export function Footer() {
  return (
    <footer className="bg-[#556B4E] px-5 pb-8 pt-16 text-white/70 lg:px-8 lg:pt-20">
      <div className="mx-auto max-w-[1180px]">
        <div className="grid gap-10 border-b border-white/12 pb-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr]">
          <div className="max-w-sm">
            <a href="#" className="inline-flex items-center gap-3 text-white">
              <span className="grid size-10 place-items-center rounded-full bg-white/10">
                <Icon name="sun" size={22} />
              </span>
              <span>
                <span className="block font-serif text-xl font-semibold">
                  Solar del Río
                </span>
                <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[.22em] text-white/55">
                  Esquina · Corrientes
                </span>
              </span>
            </a>
            <p className="mt-5 text-sm leading-7">
              Una posada familiar donde el descanso, la naturaleza y la
              hospitalidad correntina se sienten como en casa.
            </p>
          </div>

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#E4B461]">
              Explorá
            </p>
            <nav className="mt-5 flex flex-col items-start gap-3 text-sm">
              {NAV_LINKS.map(({ href, label }) => (
                <a key={label} href={href} className="hover:text-white">
                  {label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#E4B461]">
              Seguinos y compartí
            </p>
            <div className="mt-5 flex flex-col items-start gap-4 text-sm">
              <a
                href={SITE_LINKS.instagram}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-white"
              >
                <Icon name="instagram" size={18} /> @solardelriocorriente
              </a>
              <a
                href={SITE_LINKS.mapsReview}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-white"
              >
                <GoogleG size={17} /> Dejar una reseña
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 pt-7 text-center text-[11px] sm:flex-row sm:text-left">
          <span>
            © {new Date().getFullYear()} Solar del Río. Todos los derechos
            reservados.
          </span>
          <span>Hospitalidad junto a la naturaleza</span>
        </div>
      </div>
    </footer>
  );
}
