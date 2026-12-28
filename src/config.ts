// Change these before you publish.
export const WHATSAPP: string = '213676610457';
export const INSTAGRAM: string = 'https://instagram.com/XXXX';
export const PRICE = '2500 دج';
/** The name of the file the customer downloads. */
export const FILE_NAME = 'montili.skill';
/** The refund text shows only when this is above 0. */
export const REFUND_DAYS: number = 0;

const MESSAGE = 'سلام، حاب Montili';
/** The link shows only when it is a real page. */
export const hasInstagram = !INSTAGRAM.includes('XXXX');
export const hasWhatsapp = /^\d{10,15}$/.test(WHATSAPP);
export const buyLink = hasWhatsapp ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(MESSAGE)}` : INSTAGRAM;
