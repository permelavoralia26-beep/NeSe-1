// Indirizzo pubblico del sito. DOMINIO FINALE MANCANTE: quando il cliente lo sceglie
// (es. https://riflessicarignano.it) va cambiato solo qui, poi si rifà la build.
export const SITE_URL = "https://riflessi-carignano-demo.netlify.app";

const WA_NUMBER = "393396597305";
export const whatsapp = (text: string) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

export const salon = {
  name: "Riflessi",
  phone: "339 659 7305",
  phoneIntl: "+39 339 659 7305",
  telephone: "tel:+393396597305",
  address: "Piazza Carlo Alberto 41",
  postalCode: "10041",
  locality: "Carignano",
  region: "TO",
  postalCity: "10041 Carignano (TO)",
  rating: 4.5,
  booking: whatsapp("Ciao, vorrei prenotare un appuntamento"),
  info: whatsapp("Ciao, vorrei informazioni sui vostri servizi"),
  mapEmbed:
    "https://www.google.com/maps?q=Piazza%20Carlo%20Alberto%2041%2C%2010041%20Carignano%20TO&output=embed",
  mapLink: "https://www.google.com/maps/search/?api=1&query=Piazza+Carlo+Alberto+41+Carignano+TO",
  // Scheda Google (non ancora rivendicata): la ricerca apre la scheda con le recensioni.
  reviewsLink:
    "https://www.google.com/maps/search/?api=1&query=Riflessi+parrucchiere+Piazza+Carlo+Alberto+41+Carignano",
  // DATI MANCANTI: quando arrivano dal cliente, compilali qui e le parti tornano sul sito.
  hours: null as null | { day: string; time: string }[],
  legalName: null as null | string,
  vat: null as null | string,
  email: null as null | string,
  social: [] as string[],
};

export type Service = {
  id: string;
  name: string;
  short: string;
  what: string;
  forWho: string;
  expect: string;
};

// Testi generici e veri: nessun prodotto, prezzo, durata o tecnica non confermati dal cliente.
export const services: Service[] = [
  {
    id: "taglio",
    name: "Taglio",
    short: "Un taglio pensato sul tuo viso e sul tuo modo di portare i capelli.",
    what: "Il taglio dà forma ai capelli: può mantenere la linea che hai già o cambiarla del tutto.",
    forWho:
      "Per chi vuole rinnovare il look, sistemare le punte o semplicemente mantenere il proprio taglio in ordine.",
    expect:
      "Si parte da una chiacchierata su cosa desideri e su come gestisci i capelli ogni giorno, poi si passa al taglio.",
  },
  {
    id: "piega",
    name: "Piega",
    short: "Volume, movimento e un finish curato, per tutti i giorni o per un'occasione.",
    what: "La piega è l'asciugatura e la messa in forma dei capelli, liscia, mossa o voluminosa.",
    forWho:
      "Per chi vuole i capelli in ordine per una giornata importante o per sentirsi bene ogni giorno.",
    expect:
      "Scegli insieme a noi l'effetto che preferisci: lo realizziamo e ti diamo qualche consiglio per mantenerlo.",
  },
  {
    id: "colore",
    name: "Colore",
    short: "Dal ritocco alla nuova tonalità, scelta insieme a te.",
    what: "Il colore può coprire i capelli bianchi, ravvivare la tua tinta o portarti a una tonalità nuova.",
    forWho:
      "Per chi vuole un cambiamento, oppure mantenere il proprio colore sempre uniforme e luminoso.",
    expect:
      "Valutiamo insieme la base di partenza e il risultato che desideri, poi scegliamo la tonalità più adatta.",
  },
  {
    id: "meches-balayage",
    name: "Meches e balayage",
    short: "Schiariture e sfumature per portare luce tra i capelli.",
    what: "Meches e balayage sono schiariture su alcune ciocche, per un effetto di luce più o meno marcato.",
    forWho:
      "Per chi vuole illuminare i capelli con un effetto naturale, senza cambiare del tutto colore.",
    expect:
      "Decidiamo insieme quanto schiarire e dove, in base al taglio e al risultato che hai in mente.",
  },
  {
    id: "trattamenti",
    name: "Trattamenti",
    short: "Un momento di cura per capelli più morbidi e luminosi.",
    what: "I trattamenti sono dedicati alla salute dei capelli e della cute.",
    forWho:
      "Per capelli secchi, sfibrati o stressati da colore e calore, o per chi vuole semplicemente prendersene cura.",
    expect:
      "Guardiamo insieme lo stato dei tuoi capelli e ti consigliamo il trattamento più adatto.",
  },
  {
    id: "acconciature-eventi",
    name: "Acconciature per eventi",
    short: "Raccolti e acconciature per cerimonie e serate importanti.",
    what: "Acconciature pensate per un'occasione speciale: matrimoni, cerimonie, feste e serate.",
    forWho: "Per spose, invitate e per chiunque abbia un evento in cui vuole sentirsi al meglio.",
    expect:
      "Ne parliamo prima, anche con foto di ispirazione e l'abito, per creare un'acconciatura adatta a te.",
  },
];

export const serviceWhatsapp = (s: Service) => whatsapp(`Ciao, vorrei informazioni su: ${s.name}`);
