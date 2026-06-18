import { SITE_CONFIG } from "@/config/site";

type BookingCopy = {
  navLabel: string;
  heroPrimary: string;
  ctaTitle: string;
  ctaDescription: string;
  ctaButton: string;
  pageTitle: string;
  pageDescription: string;
  intro: string;
  directContact: string;
  requestDetails: string;
  emailButton: string;
  whatsappButton: string;
  phoneButton: string;
  evidenceTitle: string;
  details: string[];
  links: {
    videos: string;
    team: string;
    props: string;
    costumes: string;
  };
};

const english: BookingCopy = {
  navLabel: "Contact",
  heroPrimary: "Book The Flying Marlon Crew",
  ctaTitle: "Book The Flying Marlon Crew",
  ctaDescription:
    "For circuses, festivals, theatres, productions and events, request availability directly.",
  ctaButton: "Request Availability",
  pageTitle: "Book The Flying Marlon Crew",
  pageDescription:
    "Request availability for The Flying Marlon Crew flying trapeze act.",
  intro:
    "For booking enquiries from circuses, festivals, producers, theatres and events, contact the team directly through the channels below.",
  directContact: "Direct contact",
  requestDetails: "Useful details for your enquiry",
  emailButton: "Email booking enquiry",
  whatsappButton: "Send WhatsApp enquiry",
  phoneButton: "Call the team",
  evidenceTitle: "Review the act before contacting",
  details: [
    "Approximate date",
    "City and country",
    "Type of event",
    "Venue or space",
    "General message or production needs",
  ],
  links: {
    videos: "View videos",
    team: "Meet the crew",
    props: "Explore rigging and props",
    costumes: "View costumes",
  },
};

const copies: Record<string, BookingCopy> = {
  de: {
    navLabel: "Kontakt",
    heroPrimary: "The Flying Marlon Crew buchen",
    ctaTitle: "The Flying Marlon Crew buchen",
    ctaDescription:
      "Fuer Zirkusse, Festivals, Theater, Produktionen und Events: fragen Sie die Verfuegbarkeit direkt an.",
    ctaButton: "Verfuegbarkeit anfragen",
    pageTitle: "The Flying Marlon Crew buchen",
    pageDescription:
      "Verfuegbarkeit fuer den Flying-Trapeze-Act von The Flying Marlon Crew anfragen.",
    intro:
      "Fuer Booking-Anfragen von Zirkussen, Festivals, Produzenten, Theatern und Events kontaktieren Sie das Team direkt ueber die folgenden Kanaele.",
    directContact: "Direkter Kontakt",
    requestDetails: "Hilfreiche Angaben fuer Ihre Anfrage",
    emailButton: "Booking-Anfrage per E-Mail",
    whatsappButton: "Anfrage per WhatsApp senden",
    phoneButton: "Team anrufen",
    evidenceTitle: "Den Act vor der Anfrage ansehen",
    details: [
      "Ungefaehres Datum",
      "Stadt und Land",
      "Art der Veranstaltung",
      "Venue oder Spielflaeche",
      "Nachricht oder allgemeine Produktionsanforderungen",
    ],
    links: {
      videos: "Videos ansehen",
      team: "Crew kennenlernen",
      props: "Rigging und Props ansehen",
      costumes: "Costumes ansehen",
    },
  },
  es: {
    ...english,
    navLabel: "Contactar",
    heroPrimary: "Contratar The Flying Marlon Crew",
    ctaTitle: "Contratar The Flying Marlon Crew",
    ctaDescription:
      "Para circos, festivales, teatros, producciones y eventos, solicita disponibilidad directamente.",
    ctaButton: "Solicitar disponibilidad",
    pageTitle: "Contratar The Flying Marlon Crew",
    pageDescription:
      "Solicita disponibilidad para el acto de trapecio volante de The Flying Marlon Crew.",
    intro:
      "Para consultas de contratación de circos, festivales, productores, teatros y eventos, contacta directamente al equipo por estos canales.",
    directContact: "Contacto directo",
    requestDetails: "Datos utiles para iniciar la consulta",
    emailButton: "Enviar consulta por email",
    whatsappButton: "Enviar consulta por WhatsApp",
    phoneButton: "Llamar al equipo",
    evidenceTitle: "Revisa el acto antes de contactar",
    details: [
      "Fecha aproximada",
      "Ciudad y pais",
      "Tipo de evento",
      "Venue o espacio",
      "Mensaje o necesidades generales",
    ],
    links: {
      videos: "Ver videos",
      team: "Conocer al equipo",
      props: "Ver rigging y props",
      costumes: "Ver vestuario",
    },
  },
  pt: {
    ...english,
    navLabel: "Contato",
    heroPrimary: "Contratar The Flying Marlon Crew",
    ctaButton: "Solicitar disponibilidade",
  },
  fr: {
    ...english,
    navLabel: "Contact",
    heroPrimary: "Booker The Flying Marlon Crew",
    ctaButton: "Demander la disponibilite",
  },
  it: {
    ...english,
    navLabel: "Contatti",
    heroPrimary: "Prenota The Flying Marlon Crew",
    ctaButton: "Richiedi disponibilita",
  },
};

export function getBookingCopy(lang: string) {
  return copies[lang] || english;
}

export function getLangBase(lang: string) {
  return lang === "de" ? "" : `/${lang}`;
}

export function getBookingUrl(lang: string) {
  return `${getLangBase(lang)}/book`;
}

export function getBookingMailto(lang: string) {
  const copy = getBookingCopy(lang);
  const subject = encodeURIComponent(copy.pageTitle);
  const body = encodeURIComponent(`${copy.intro}\n\n${copy.details.map((item) => `${item}:`).join("\n")}`);
  return `mailto:${SITE_CONFIG.contact.email}?subject=${subject}&body=${body}`;
}

export function getBookingWhatsAppUrl(lang: string) {
  const copy = getBookingCopy(lang);
  const text = encodeURIComponent(`${copy.pageTitle}\n\n${copy.details.map((item) => `${item}:`).join("\n")}`);
  return `https://wa.me/${SITE_CONFIG.social.whatsapp}?text=${text}`;
}
