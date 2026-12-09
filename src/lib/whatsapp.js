import { CONTACT } from '../data/site.js';

/** wa.me link with an optional prefilled message. */
export const whatsappUrl = (message = CONTACT.whatsappMessage) =>
  `https://wa.me/${CONTACT.whatsappNumber}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
