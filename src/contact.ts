// Business contact details, used by the Contact page and the "Request a part" form.
// Fill these in and every WhatsApp, call and email button on the site comes to life.
// Leave a value empty ('') and its buttons show "coming soon" instead.
export const CONTACT = {
  // WhatsApp number, written as you'd dial it locally, e.g. '082 123 4567'
  whatsapp: '',
  // Cell number, written as you want it shown, e.g. '082 123 4567'
  cell: '',
  // Email address, e.g. 'sales@example.co.za'
  email: '',
}

// '082 123 4567' -> '27821234567' (South African local number to international digits)
export function toInternational(number: string): string {
  const digits = number.replace(/\D/g, '')
  return digits.startsWith('0') ? `27${digits.slice(1)}` : digits
}
