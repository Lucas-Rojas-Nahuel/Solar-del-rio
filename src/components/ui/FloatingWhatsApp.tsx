import { Icon } from './Icon'
import { buildWhatsAppHref } from '../../utils/whatsapp'

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppHref()}
      target="_blank"
      rel="noreferrer"
      className="floating-whatsapp fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-[#556B4E] text-white shadow-[0_10px_30px_rgba(27,62,45,.35)] transition hover:-translate-y-1 hover:bg-[#43583E] sm:bottom-7 sm:right-7 sm:size-16"
      aria-label="Consultar disponibilidad por WhatsApp"
    >
      <Icon name="whatsapp" size={27} />
    </a>
  )
}