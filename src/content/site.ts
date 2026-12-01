const zip = "79798";
const town = "Jestetten";

export const siteUrl = "https://www.shalatrockenbau.com";

export const contact = {
  company: "Shala Trockenbau",
  name: "Arsim Shala",
  phone: "+49 1577 8734724",
  email: "info@shalatrockenbau.com",
  street: "Dorfstraße 8",
  zip,
  town,
  city: `${zip} ${town}`,
  area: `${town} und Umgebung`,
};

export const serviceArea = ["Jestetten", "Klettgau", "Waldshut-Tiengen", "Singen", "Konstanz"];

export const telHref = `tel:${contact.phone.replace(/\s/g, "")}`;
export const mailHref = `mailto:${contact.email}`;
export const whatsappHref = `https://wa.me/${contact.phone.replace(/\D/g, "")}`;

export interface NavItem {
  href: string;
  label: string;
}

export const nav: NavItem[] = [
  { href: "/#leistungen", label: "Leistungen" },
  { href: "/#ueber-uns", label: "Über uns" },
  { href: "/#ablauf", label: "Ablauf" },
  { href: "/#kontakt", label: "Kontakt" },
];

export interface TextItem {
  title: string;
  text: string;
}

export interface Service extends TextItem {
  image: string;
  alt: string;
}

export const services: Service[] = [
  {
    title: "Trockenbau",
    text: "Trennwände, abgehängte Decken, Akustikdecken, Schachtwände und Vorsatzschalen aus Gipskarton, inklusive Spachtelarbeiten.",
    image: "/services/trockenbau.jpg",
    alt: "Gipskartonplatte wird an ein Metallständerwerk geschraubt",
  },
  {
    title: "Bodenverlegung",
    text: "Bodenbeläge wie Laminat, Vinyl, PVC und Teppichboden fachgerecht verlegt, vom vorbereiteten Untergrund bis zur Sockelleiste.",
    image: "/services/boden.jpg",
    alt: "Handwerker verlegt Laminat in einem Wohnraum",
  },
  {
    title: "Tapezieren mit Raufaser",
    text: "Raufasertapete faltenfrei tapeziert, Wände und Decken gestrichen. Malerarbeiten aus einer Hand.",
    image: "/services/tapezieren.jpg",
    alt: "Handwerker tapeziert eine Wand mit Raufaser",
  },
  {
    title: "Renovierung",
    text: "Wohnungsrenovierung, Sanierung und Modernisierung von Wohnungen und Häusern, auch Altbausanierung.",
    image: "/services/renovierung.jpg",
    alt: "Frisch renovierter, heller Wohnraum",
  },
  {
    title: "Brandschutz",
    text: "Feuerhemmende Brandschutzwände und Brandschutzdecken in F30, F60 und F90 nach zugelassenem Herstellersystem, mit Übereinstimmungserklärung.",
    image: "/services/brandschutz.jpg",
    alt: "Montage von Brandschutzplatten an einer Trockenbauwand",
  },
  {
    title: "Spachteltechnik & Wanddesign",
    text: "Dekorative Spachteltechniken für Wände und Decken: Betonoptik, Struktur- und Effektoberflächen, Akzentwände und glatte, hochwertige Oberflächen.",
    image: "/services/spachteltechnik.jpg",
    alt: "Handwerker trägt Spachtelputz in Betonoptik an einer Akzentwand auf",
  },
];

export const serviceList = [
  "Trockenbau",
  "Innenausbau",
  "Gipskartonarbeiten",
  "Trennwände",
  "Abgehängte Decken",
  "Akustikdecken",
  "Schachtwände",
  "Vorsatzschalen",
  "Spachtelarbeiten",
  "Brandschutzwände",
  "Brandschutzdecken",
  "F30 / F60 / F90 Konstruktionen",
  "Bodenverlegung",
  "Laminat",
  "Vinylboden",
  "PVC-Boden",
  "Teppichboden",
  "Raufasertapete",
  "Dekorative Spachteltechnik",
  "Betonoptik",
  "Struktur- und Effektoberflächen",
  "Wand- und Deckengestaltung",
  "Akzentwände",
  "Wohnungsmodernisierung",
];

export const keywords = [
  "Trockenbau",
  "Bodenverlegung",
  "Raufasertapete",
  "Renovierung",
  "Brandschutz F30 bis F90",
  "Saubere Ausführung",
  "Faire Preise",
  "Termintreue",
  "Jestetten und Umgebung",
];

export const steps: TextItem[] = [
  { title: "Anfrage", text: "Sie rufen an oder schreiben per WhatsApp oder E-Mail." },
  { title: "Besichtigung & Angebot", text: "Wir schauen uns alles vor Ort an, Sie erhalten ein klares Angebot." },
  { title: "Ausführung", text: "Saubere Montage zum vereinbarten Termin." },
];
