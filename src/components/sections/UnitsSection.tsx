import { UNITS } from "../../data/posada";
import { buildWhatsAppHref } from "../../utils/whatsapp";
import { Icon } from "../ui/Icon";
import { SectionHeading } from "../ui/SectionHeading";

export function UnitsSection() {
  return (
    <section
      id="alojamiento"
      className="scroll-mt-24 px-5 pb-28 pt-48 sm:pt-40 lg:px-8 lg:pb-32 lg:pt-44"
    >
      <div className="mx-auto max-w-[1180px]">
        <SectionHeading
          eyebrow="Dormir entre historia"
          title="Nuestras unidades"
          description="Habitaciones amplias que conservan la altura, la luz y los detalles nobles de la casona, renovadas para brindar todo el confort actual."
        />

        <div className="mt-12 grid gap-7 lg:grid-cols-2">
          {UNITS.map((unit) => (
            <article
              key={unit.title}
              className="unit-card group overflow-hidden rounded-[20px] border border-[#556B4E]/10 bg-white"
            >
              <div className="relative h-[270px] overflow-hidden sm:h-[330px]">
                <img
                  src={unit.image}
                  alt={unit.alt}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.035]"
                />
                <span className="absolute left-5 top-5 rounded-full bg-white/95 px-4 py-2 text-xs font-bold text-[#556B4E] shadow-sm backdrop-blur-sm">
                  {unit.capacity}
                </span>
              </div>

              <div className="p-6 sm:p-8">
                <h3 className="font-serif text-3xl leading-tight font-medium tracking-[-0.02em] text-[#556B4E]">
                  {unit.title}
                </h3>
                <p className="mt-3 leading-7 text-[#5A635C]">
                  {unit.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 border-y border-[#E9E3DB] py-5">
                  {unit.features.map(([icon, label]) => (
                    <span
                      key={label}
                      className="flex items-center gap-2 text-xs font-semibold text-[#4F5C51]"
                    >
                      <Icon name={icon} size={17} className="text-[#D49A3A]" />{" "}
                      {label}
                    </span>
                  ))}
                </div>

                <a
                  href={buildWhatsAppHref({ unit: unit.title })}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#556B4E] transition hover:gap-3 hover:text-[#D49A3A]"
                >
                  {unit.button} <Icon name="arrow" size={18} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
