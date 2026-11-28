import { useState, type ReactNode } from "react";
import { HERO_DATA } from "../../data/posada";
import { buildWhatsAppHref } from "../../utils/whatsapp";
import { Icon, type IconName } from "../ui/Icon";

export function Hero() {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");

  return (
    <section className="relative">
      <div className="hero-panel relative min-h-[680px] overflow-hidden lg:min-h-[730px]">
        <img
          src={HERO_DATA.image}
          alt={HERO_DATA.alt}
          className="absolute inset-0 h-full w-full object-cover object-[66%_center]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(16,37,27,.9)_0%,rgba(16,37,27,.63)_42%,rgba(16,37,27,.12)_75%),linear-gradient(0deg,rgba(13,29,22,.58)_0%,transparent_55%)]" />

        <div className="relative mx-auto flex min-h-[680px] max-w-[1240px] items-center px-5 pb-44 pt-20 lg:min-h-[730px] lg:px-8 lg:pb-32 lg:pt-16">
          <div className="max-w-[710px] text-white">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-[0.04em] backdrop-blur-sm">
              <span className="size-1.5 rounded-full bg-[#E4B461]" />
              {HERO_DATA.badgeCity} <span className="text-white/50">•</span>{" "}
              {HERO_DATA.badgeHighlight}
            </div>
            <h1 className="text-balance font-serif text-[43px] leading-[1.07] font-medium tracking-[-0.035em] sm:text-6xl lg:text-[70px]">
              {HERO_DATA.title}
            </h1>
            <p className="mt-6 max-w-[620px] text-base leading-7 text-white/85 sm:text-lg sm:leading-8">
              {HERO_DATA.subtitle}
            </p>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10 translate-y-[46%] px-4 sm:px-5">
        <div className="booking-shadow mx-auto max-w-[1120px] rounded-[22px] bg-white p-3 sm:p-4">
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_.75fr_auto] lg:items-stretch">
            <BookingField label="Check-in" icon="calendar">
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="booking-input"
                aria-label="Fecha de check-in"
              />
            </BookingField>

            <BookingField label="Check-out" icon="calendar">
              <input
                type="date"
                value={checkOut}
                min={checkIn}
                onChange={(e) => setCheckOut(e.target.value)}
                className="booking-input"
                aria-label="Fecha de check-out"
              />
            </BookingField>

            <BookingField label="Huéspedes" icon="users">
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="booking-input cursor-pointer"
                aria-label="Cantidad de huéspedes"
              >
                {[1, 2, 3, 4, 5].map((number) => (
                  <option key={number} value={number}>
                    {number} {number === 1 ? "huésped" : "huéspedes"}
                  </option>
                ))}
              </select>
            </BookingField>

            <a
              href={buildWhatsAppHref({ checkIn, checkOut, guests })}
              target="_blank"
              rel="noreferrer"
              className="flex min-h-16 items-center justify-center gap-2 rounded-[15px] bg-[#D49A3A] px-6 text-center text-sm font-bold text-white transition hover:bg-[#B77F26] lg:min-w-[230px]"
            >
              <Icon name="whatsapp" size={19} />
              Consultar por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function BookingField({
  label,
  icon,
  children,
}: {
  label: string;
  icon: IconName;
  children: ReactNode;
}) {
  return (
    <label className="flex min-h-16 items-center gap-3 rounded-[15px] bg-[#F7F3EB] px-4">
      <Icon name={icon} size={20} className="shrink-0 text-[#D49A3A]" />
      <span className="min-w-0 flex-1">
        <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[#6E6759]">
          {label}
        </span>
        {children}
      </span>
    </label>
  );
}
