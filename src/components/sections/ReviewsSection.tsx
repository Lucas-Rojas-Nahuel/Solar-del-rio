import { REVIEWS, SITE_LINKS } from '../../data/posada'
import { GoogleG } from '../ui/GoogleG'
import { Icon } from '../ui/Icon'

export function ReviewsSection() {
  return (
    <section id="resenas" className="scroll-mt-20 px-5 py-24 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-[1180px]">
        <div className="flex flex-col items-center justify-between gap-7 text-center lg:flex-row lg:text-left">
          <div className="max-w-[650px]">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#D49A3A]">
              Experiencias compartidas
            </p>
            <h2 className="mt-3 font-serif text-4xl leading-tight font-medium tracking-[-0.025em] text-[#556B4E] sm:text-[46px]">
              Lo que dicen nuestros huéspedes
            </h2>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-[#556B4E]/10 bg-white px-5 py-4 shadow-[0_10px_35px_rgba(46,90,68,.07)]">
            <GoogleG />
            <div className="text-left">
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold text-[#1F2421]">4.8</span>
                <span className="flex gap-0.5 text-[#D49A3A]" aria-label="4.8 de 5 estrellas">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span key={star} aria-hidden="true">
                      ★
                    </span>
                  ))}
                </span>
              </div>
              <p className="text-[11px] font-semibold text-[#5A635C]">Valoración en Google Maps</p>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {REVIEWS.map((review) => (
            <article
              key={review.name}
              className="testimonial-card flex min-h-[310px] flex-col rounded-[20px] border border-[#556B4E]/10 bg-white p-7 sm:p-8"
            >
              <div className="flex items-start justify-between">
                <span className="flex gap-0.5 text-sm text-[#D49A3A]" aria-hidden="true">
                  ★★★★★
                </span>
                <Icon name="quote" size={30} className="text-[#D49A3A]/40" />
              </div>

              <blockquote className="mt-7 flex-1 font-serif text-[19px] leading-8 text-[#435344]">
                “{review.text}”
              </blockquote>

              <div className="mt-7 flex items-center gap-3 border-t border-[#E9E3DB] pt-5">
                <span className="grid size-10 place-items-center rounded-full bg-[#E8E1D3] text-sm font-bold text-[#556B4E]">
                  {review.initial}
                </span>
                <div>
                  <p className="text-sm font-bold text-[#1F2421]">{review.name}</p>
                  <p className="mt-0.5 text-xs text-[#5A635C]">{review.origin}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 overflow-hidden rounded-[22px] bg-[#556B4E] p-7 text-white sm:p-9">
          <div className="flex flex-col items-center justify-between gap-7 text-center md:flex-row md:text-left">
            <div>
              <p className="font-serif text-2xl font-medium sm:text-[28px]">¿Ya te hospedaste con nosotros?</p>
              <p className="mt-2 text-sm leading-6 text-white/70">
                Tu experiencia ayuda a otros viajeros a descubrir este rincón de Esquina.
              </p>
            </div>

            <a
              href={SITE_LINKS.mapsReview}
              target="_blank"
              rel="noreferrer"
              className="flex shrink-0 items-center gap-3 rounded-full border border-white/35 bg-white px-5 py-3.5 text-sm font-bold text-[#556B4E] transition hover:-translate-y-0.5 hover:bg-[#F7F3EB]"
            >
              <GoogleG size={20} /> Dejanos tu reseña en Google Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}