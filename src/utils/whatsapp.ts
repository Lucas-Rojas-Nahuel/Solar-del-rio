export interface WhatsAppQuery {
  unit?: string
  checkIn?: string
  checkOut?: string
  guests?: string
}

// Reemplaza por el número real con código de país (sin + ni espacios), ej: '5493777000000'
const WHATSAPP_NUMBER = '5493777805126'

export function buildWhatsAppHref({ unit, checkIn, checkOut, guests }: WhatsAppQuery = {}): string {
  const details =
    checkIn && checkOut
      ? ` para ${guests} huésped${guests === '1' ? '' : 'es'}, del ${checkIn} al ${checkOut}`
      : ''

  const message = unit
    ? `Hola, quisiera consultar disponibilidad para ${unit}.`
    : `Hola, quisiera consultar disponibilidad${details}.`

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}