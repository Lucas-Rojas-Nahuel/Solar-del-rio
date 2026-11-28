import { useState } from "react";
import { NAV_LINKS } from "../../data/posada";
import { buildWhatsAppHref } from "../../utils/whatsapp";
import { Icon } from "../ui/Icon";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#556B4E]/10 bg-[#F7F3EB]/95 backdrop-blur-md">
      <div className="mx-auto flex h-[76px] max-w-[1240px] items-center justify-between px-5 lg:px-8">
        <a
          href="#"
          className="group flex items-center gap-3"
          aria-label="Solar del Río, inicio"
        >
          <span className="grid size-10 place-items-center rounded-full bg-[#E8E1D3] text-[#556B4E] transition-transform group-hover:rotate-12">
            <Icon name="sun" size={22} />
          </span>
          <span className="leading-none">
            <span className="font-serif text-[19px] font-semibold tracking-[-0.02em] text-[#556B4E]">
              Solar del Río
            </span>
            <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.24em] text-[#6E6759]">
              Esquina · Corrientes
            </span>
          </span>
        </a>

        <nav
          className="hidden items-center gap-8 lg:flex"
          aria-label="Navegación principal"
        >
          {NAV_LINKS.map(({ href, label }) => (
            <a
              key={label}
              href={href}
              className="nav-link text-sm font-medium text-[#5A635C] hover:text-[#556B4E]"
            >
              {label}
            </a>
          ))}
        </nav>

        <a
          href={buildWhatsAppHref()}
          target="_blank"
          rel="noreferrer"
          className="hidden items-center gap-2 rounded-full bg-[#D49A3A] px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#B77F26] lg:flex"
        >
          <Icon name="whatsapp" size={18} />
          Consultar disponibilidad
        </a>

        <button
          onClick={() => setMenuOpen((prev) => !prev)}
          className="grid size-10 place-items-center rounded-full border border-[#556B4E]/15 text-[#556B4E] lg:hidden"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          <span
            className={`menu-toggle-icon ${menuOpen ? "is-open" : ""}`}
            aria-hidden="true"
          >
            <span />
            <span />
            <span />
          </span>
        </button>
      </div>

      <div
        id="mobile-navigation"
        className={`mobile-menu bg-[#F7F3EB] lg:hidden ${menuOpen ? "is-open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <div className="overflow-hidden">
          <nav className="flex flex-col border-t border-[#556B4E]/10 px-5 pb-6 pt-3">
            {NAV_LINKS.map(({ href, label }) => (
              <a
                key={label}
                href={href}
                onClick={closeMenu}
                tabIndex={menuOpen ? 0 : -1}
                className="mobile-menu-link border-b border-[#556B4E]/10 py-3.5 font-medium text-[#556B4E]"
              >
                {label}
              </a>
            ))}
            <a
              href={buildWhatsAppHref()}
              target="_blank"
              rel="noreferrer"
              tabIndex={menuOpen ? 0 : -1}
              className="mobile-menu-link mt-5 flex items-center justify-center gap-2 rounded-full bg-[#D49A3A] px-5 py-3.5 text-sm font-semibold text-white"
            >
              <Icon name="whatsapp" size={18} /> Consultar disponibilidad
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
