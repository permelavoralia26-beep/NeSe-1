// Indirizzo pubblico della demo (Netlify). Nella versione da vendere: dominio del cliente.
export const SITE_URL = "https://riflessi-carignano-demo.netlify.app";

export const salon = {
  name: "Riflessi",
  phone: "339 659 7305",
  telephone: "tel:+393396597305",
  address: "Piazza Carlo Alberto 41",
  postalCity: "10041 Carignano (TO)",
  city: "Carignano (TO)",
  rating: 4.5,
  booking: "https://wa.me/393396597305?text=Ciao%2C%20vorrei%20prenotare%20un%20appuntamento",
  info: "https://wa.me/393396597305?text=Ciao%2C%20vorrei%20informazioni%20sui%20vostri%20servizi",
  mapEmbed:
    "https://www.google.com/maps?q=Piazza%20Carlo%20Alberto%2041%2C%2010041%20Carignano%20TO&output=embed",
  mapLink: "https://www.google.com/maps/search/?api=1&query=Piazza+Carlo+Alberto+41+Carignano+TO",
  // Scheda Google (non rivendicata): la ricerca apre la scheda con le recensioni.
  reviewsLink:
    "https://www.google.com/maps/search/?api=1&query=Riflessi+parrucchiere+Piazza+Carlo+Alberto+41+Carignano",
  // DATI MANCANTI (demo): da chiedere al cliente
  hours: null as null | { day: string; time: string }[],
  vat: null as null | string,
};
