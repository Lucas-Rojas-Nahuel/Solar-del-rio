import { AMENITIES } from "../../data/posada";
import { Icon } from "../ui/Icon";
import { SectionHeading } from "../ui/SectionHeading";

export function AmenitiesSection() {
  return (
    <section
      id="servicios"
      className="scroll-mt-20 bg-[#EEE8DC] px-5 py-24 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-[1180px]">
        <SectionHeading
          eyebrow="Todo lo que necesitás"
          title="Comodidades para disfrutar"
          description="Servicios simples y cuidados para que el único plan sea bajar el ritmo y sentirse bien."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {AMENITIES.map((amenity, index) => (
            <article
              key={amenity.title}
              className="amenity-card rounded-[18px] border border-[#556B4E]/8 bg-white p-6 sm:p-7"
            >
              <div className="mb-7 flex items-start justify-between">
                <span
                  className={`grid size-12 place-items-center rounded-full ${
                    amenity.icon === "pool"
                      ? "bg-[#2488B5]/12 text-[#2488B5]"
                      : "bg-[#EFE5D4] text-[#556B4E]"
                  }`}
                >
                  <Icon name={amenity.icon} size={24} />
                </span>
                <span className="font-serif text-sm italic text-[#D49A3A]">
                  0{index + 1}
                </span>
              </div>

              <h3 className="font-serif text-[22px] font-medium text-[#556B4E]">
                {amenity.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#5A635C]">
                {amenity.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
