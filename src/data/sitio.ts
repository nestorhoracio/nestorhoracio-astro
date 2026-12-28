// Datos de contacto en un solo lugar. El footer, contacto y la política todavía
// escriben el número a mano: si cambia, buscar también ahí.
export const WHATSAPP = "59899474094";
export const waLink = (texto: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
