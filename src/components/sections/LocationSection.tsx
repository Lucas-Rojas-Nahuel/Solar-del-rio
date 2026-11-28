import { SITE_LINKS } from "../../data/posada";
import { buildWhatsAppHref } from "../../utils/whatsapp";
import { Icon } from "../ui/Icon";

export function LocationSection() {
  return (
    <section
      id="ubicacion"
      className="scroll-mt-20 bg-[#EEE8DC] px-5 py-24 lg:px-8 lg:py-28"
    >
      <div className="mx-auto grid max-w-[1180px] items-stretch gap-10 lg:grid-cols-[.88fr_1.12fr] lg:gap-16">
        <div className="py-2">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#D49A3A]">
            Encontranos en Esquina
          </p>
          <h2 className="mt-3 font-serif text-4xl leading-tight font-medium tracking-[-0.025em] text-[#556B4E] sm:text-[46px]">
            Ubicación y horarios
          </h2>

          <div className="mt-9 flex gap-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#E8E1D3] text-[#556B4E]">
              <Icon name="pin" size={22} />
            </span>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#6E6759]">
                Dirección
              </p>
              <p className="mt-1 font-serif text-xl leading-7 text-[#435344]">
                Santa Rita 762
                <br />
                Esquina, Corrientes
              </p>
              <p className="mt-3 text-sm leading-6 text-[#5A635C]">
                A 10 min a pie del centro y cerca de la Iglesia Santa Rita.
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3">
            <InfoBadge label="Check-in" value="13:00 hs" />
            <InfoBadge label="Check-out" value="10:00 hs" />
          </div>

          <div className="mt-8 border-t border-[#556B4E]/12 pt-7">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#6E6759]">
              Contacto directo
            </p>
            <a
              href={buildWhatsAppHref()}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-[#556B4E] transition hover:text-[#D49A3A]"
            >
              <Icon name="whatsapp" size={19} /> Escribinos por WhatsApp{" "}
              <Icon name="arrow" size={17} />
            </a>
          </div>
        </div>

        <a
          href={SITE_LINKS.mapsDirections}
          target="_blank"
          rel="noreferrer"
          className="map-card group relative min-h-[440px] overflow-hidden rounded-[24px] border-[6px] border-white bg-[#E8E4D8] shadow-[0_18px_50px_rgba(46,90,68,.12)]"
          aria-label="Abrir ubicación de Solar del Río en Google Maps"
        >
          <div className="absolute inset-0 map-grid" />
          <div className="map-river absolute -right-16 -top-20 h-[620px] w-[230px] rotate-[12deg] rounded-[50%] bg-[#B7D9D5]" />
          <div className="map-road map-road-one" />
          <div className="map-road map-road-two" />
          <div className="map-road map-road-three" />

          <span className="absolute left-[13%] top-[18%] text-[10px] font-bold uppercase tracking-[.16em] text-[#718177]">
            Centro de Esquina
          </span>
          <span className="absolute right-[7%] top-[44%] -rotate-90 text-[10px] font-bold uppercase tracking-[.2em] text-[#55837F]">
            Río Corriente
          </span>

          <div className="absolute left-[53%] top-[45%] -translate-x-1/2 -translate-y-1/2">
            <span className="map-pin-pulse absolute left-1/2 top-1/2 size-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D49A3A]/20" />
            <span className="relative grid size-14 place-items-center rounded-full bg-[#556B4E] text-white shadow-xl transition group-hover:scale-110">
              <Icon name="pin" size={25} />
            </span>
            <span className="absolute left-1/2 top-[68px] w-max -translate-x-1/2 rounded-lg bg-white px-3 py-2 text-xs font-bold text-[#556B4E] shadow-lg">
              Solar del Río
            </span>
          </div>

          <span className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-white px-5 py-3.5 text-xs font-bold text-[#556B4E] shadow-lg transition group-hover:-translate-y-1">
            Cómo llegar en Google Maps <Icon name="arrow" size={17} />
          </span>
        </a>
      </div>
    </section>
  );
}

function InfoBadge({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-[#556B4E]/10 bg-white p-4">
      <div className="flex items-center gap-2 text-[#D49A3A]">
        <Icon name="clock" size={17} />
        <span className="text-[10px] font-bold uppercase tracking-[.12em]">
          {label}
        </span>
      </div>
      <p className="mt-2 font-serif text-xl font-medium text-[#556B4E]">
        {value}
      </p>
    </div>
  );
}
