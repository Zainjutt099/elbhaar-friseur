import { BusinessInfo, AdvantageItem, ServiceItem, ReviewItem, GalleryItem, ImagePlaceholderSpec } from '../types';

export const BUSINESS_INFO: BusinessInfo = {
  name: "Elbhaar Friseur",
  tagline: "Your Hair. Our Passion.",
  address: "Fruchtallee 108",
  city: "20259 Hamburg – Eimsbüttel",
  country: "Deutschland",
  phone: "+49 40 69663822",
  phoneFormatted: "+49 40 69663822",
  bookingUrl: "https://buchung.treatwell.de",
  businessHours: "Täglich ab 09:00 Uhr geöffnet",
  email: "info@elb-haar.de",
  googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Fruchtallee+108+20259+Hamburg",
  rating: 4.9,
  reviewCount: 379
};

export const ADVANTAGES: AdvantageItem[] = [
  {
    id: "beratung",
    iconName: "MessageSquare",
    title: "Professionelle Beratung",
    description: "Jeder Besuch beginnt mit einer ausführlichen Typberatung, bei der Ihre persönlichen Wünsche, Gesichtsform und Haarstruktur berücksichtigt werden."
  },
  {
    id: "analyse",
    iconName: "Sparkles",
    title: "Personalisierte Haaranalyse",
    description: "Wir analysieren den Zustand Ihrer Kopfhaut und Haare sorgfältig, um die optimalen Pflege- und Farbtechniken für langanhaltenden Glanz auszuwählen."
  },
  {
    id: "produkte",
    iconName: "Award",
    title: "Premium L'Oréal Professional",
    description: "Exklusive Verwendung von hochwertigen L'Oréal Professionnel Pflege- und Farbserien für maximale Haarschonung und brillante Farbergebnisse."
  },
  {
    id: "techniken",
    iconName: "Scissors",
    title: "Moderne Haartechniken",
    description: "Von präzisen Freihand-Balayage-Techniken über klassische Foliensträhnen bis hin zu modernen Trendhaarschnitten – stets auf dem neuesten Stand."
  },
  {
    id: "stylisten",
    iconName: "UserCheck",
    title: "Erfahrene Stylisten",
    description: "Unser leidenschaftliches Team kombiniert jahrelange meisterhafte Erfahrung mit kontinuierlicher Weiterbildung in internationalen Trends."
  },
  {
    id: "atmosphaere",
    iconName: "Heart",
    title: "Entspannende Atmosphäre",
    description: "Genießen Sie Ihren Friseurbesuch in einem lichtdurchfluteten, skandinavisch-modernen Ambiente mit erfrischenden Getränken und Wohlfühl-Service."
  },
  {
    id: "service",
    iconName: "ShieldCheck",
    title: "Individueller Service",
    description: "Keine Fließbandarbeit. Wir nehmen uns garantiert die notwendige Zeit für Ihr Wunschergebnis ohne Hektik und Kompromisse."
  },
  {
    id: "ergebnisse",
    iconName: "CheckCircle",
    title: "Langanhaltende Ergebnisse",
    description: "Haarschnitte und Colorationen, die nicht nur am Tag des Besuchs perfekt aussehen, sondern sich auch zu Hause mühelos stylen lassen."
  }
];

export const SPECIAL_HIGHLIGHT_SERVICES: ServiceItem[] = [
  {
    id: "ansatz-straehnen-folien",
    title: "Damen – Ansatz Strähnen Folien inkl. L'Oréal Professionnel",
    category: "farbe",
    description: "Exklusive Foliensträhnen für den Ansatz mit feinsten Nuancen, pflegendem Glossing und hochwirksamer L'Oréal Professionnel Tiefenpflege für strahlenden Glanz.",
    duration: "ca. 120 Min.",
    price: "ab 95 €",
    isHighlight: true,
    highlightTag: "Beliebtestes Highlight"
  },
  {
    id: "ansatz-faerben-cut-go",
    title: "Damen – Ansatz färben inkl. Cut & Go",
    category: "farbe",
    description: "Gleichmäßige, brillante Ansatzabdeckung mit schonender Farbrezeptur, inklusive individuellem Präzisionshaarschnitt und erfrischendem Styling.",
    duration: "ca. 90 Min.",
    price: "ab 75 €",
    isHighlight: true,
    highlightTag: "Kundenfavorit"
  }
];

export const SERVICES: ServiceItem[] = [
  ...SPECIAL_HIGHLIGHT_SERVICES,
  {
    id: "damen-haarschnitt",
    title: "Damen Haarschnitt & Verwöhnstyling",
    category: "damen",
    description: "Ausführliche Beratung, entspannende Haarwäsche mit Kopfmassage, typgerechter Präzisionshaarschnitt und modernes Föhnstyling.",
    duration: "ca. 60 Min.",
    price: "ab 55 €"
  },
  {
    id: "herren-haarschnitt",
    title: "Herren Haarschnitt & Styling",
    category: "herren",
    description: "Klassischer oder moderner Herrenhaarschnitt inklusive Waschen, erfrischender Kopfhautpflege, Konturenschnitt und Finish-Styling.",
    duration: "ca. 45 Min.",
    price: "ab 38 €"
  },
  {
    id: "balayage-gloss",
    title: "Balayage & Glossing Komplettpaket",
    category: "farbe",
    description: "Sanfte Freihand-Aufhellungstechnik für natürliche Farbverläufe, individuellem Glossing-Veredelungston und intensiver Strukturpflege.",
    duration: "ca. 150 Min.",
    price: "ab 140 €"
  },
  {
    id: "folienstraehnen-ganzkopf",
    title: "Ganzkopf Foliensträhnen",
    category: "farbe",
    description: "Feine Lichtakzente im gesamten Haar für maximale Dimension und Helligkeit, angepasst an Ihren Teint.",
    duration: "ca. 135 Min.",
    price: "ab 110 €"
  },
  {
    id: "haar-care-treatment",
    title: "L'Oréal Professionnel Intensiv-Haarkur",
    category: "pflege",
    description: "Tiefenwirksame Pflegebehandlung zur Befeuchtung, Kräftigung und Regeneration von strapazierter Haarstruktur.",
    duration: "ca. 30 Min.",
    price: "ab 25 €"
  },
  {
    id: "foehen-styling",
    title: "Waschen & Föhnen / Event-Styling",
    category: "damen",
    description: "Verwöhnwäsche und professionelles Föhn- oder Locken-Styling für besondere Anlässe oder das wöchentliche Wohlgefühl.",
    duration: "ca. 45 Min.",
    price: "ab 35 €"
  }
];

export const REVIEWS: ReviewItem[] = [
  {
    id: "rev-1",
    author: "Sophie M.",
    rating: 5,
    date: "Vor 2 Tagen",
    service: "Damen – Ansatz Strähnen Folien",
    text: "Absolut begeistert! Die Beratung war wahnsinnig ehrlich und professionell. Meine Strähnen sehen extrem natürlich aus und die Haare fühlen sich nach den L'Oréal Produkten super gesunde an. Bester Friseur in Eimsbüttel!",
    source: "Treatwell"
  },
  {
    id: "rev-2",
    author: "Maximilian K.",
    rating: 5,
    date: "Vor 1 Woche",
    service: "Herren Haarschnitt",
    text: "Perfekter Übergang und sehr freundliches Team. Hab mich von der ersten Minute an wohlgefühlt. Die Terminbuchung über Treatwell klappt reibungslos. Absolute Empfehlung!",
    source: "Treatwell"
  },
  {
    id: "rev-3",
    author: "Laura & Elena B.",
    rating: 5,
    date: "Vor 2 Wochen",
    service: "Balayage & Cut",
    text: "Wunderschöner Salon mit skandinavischem Flair. Der Inhaber nimmt sich unglaublich viel Zeit für die persönliche Haaranalyse. Das Ergebnis hat all meine Erwartungen übertroffen!",
    source: "Google"
  },
  {
    id: "rev-4",
    author: "Anna-Lena S.",
    rating: 5,
    date: "Vor 3 Wochen",
    service: "Damen – Ansatz färben Cut & Go",
    text: "Toller Schnitt, tolle Farbe, faire Preise! Das Team arbeitet extrem präzise und mit viel Liebe zum Detail. Ich komme garantiert wieder.",
    source: "Treatwell"
  }
];

export const REVIEW_HIGHLIGHTS = [
  "Professionelle Beratung",
  "Freundliches Team",
  "Exzellente Haarschnitt-Qualität",
  "Moderner & sauberer Salon",
  "Hochwertige L'Oréal Produkte",
  "Wertvolle Investition",
  "Inhaber antwortet persönlich"
];

export const IMAGE_SPECS: ImagePlaceholderSpec[] = [
  {
    id: "hero-image",
    label: "Hero Image (Client Photo)",
    category: "Hero Banner",
    dimensions: "1920 × 1080 px",
    aspectRatio: "16/9",
    description: "Großflächiges, stimmungsvolles Foto der Stylisten in Aktion oder eines strahlenden Endergebnisses im Elbhaar Salon."
  },
  {
    id: "salon-interior",
    label: "Salon Interior Photo",
    category: "Über Uns / Salon",
    dimensions: "1200 × 900 px",
    aspectRatio: "4/3",
    description: "Einblick in das moderne, skandinavisch gestaltete Interieur mit Frisierstühlen, Bedienplätzen und Waschlounge."
  },
  {
    id: "hair-coloring",
    label: "Hair Coloring Showcase",
    category: "Leistungen / Coloration",
    dimensions: "1080 × 1080 px",
    aspectRatio: "1/1",
    description: "Nahaufnahme von meisterhaften Strähnen-, Balayage- oder Glossing-Farbergebnissen unter professionellem Licht."
  },
  {
    id: "hair-styling",
    label: "Hair Styling Showcase",
    category: "Leistungen / Styling",
    dimensions: "1080 × 1080 px",
    aspectRatio: "1/1",
    description: "Elegantes Föhnstyling, Welle oder moderne Kurzhaarschnitt-Kreation."
  },
  {
    id: "customer-result",
    label: "Customer Result Photo",
    category: "Galerie / Kundenergebnis",
    dimensions: "1080 × 1350 px",
    aspectRatio: "3/4",
    description: "Strahlender Kunde von hinten oder der Seite mit brillantem Glanz und vollem Volumen."
  },
  {
    id: "before-after",
    label: "Before / After Photo",
    category: "Galerie / Vorher-Nachher",
    dimensions: "1200 × 800 px",
    aspectRatio: "16/9",
    description: "Direkter Vergleich zwischen dem Ausgangszustand und der veredelten Haartransformation."
  },
  {
    id: "team-photo",
    label: "Team Photo",
    category: "Galerie / Team",
    dimensions: "1200 × 800 px",
    aspectRatio: "16/9",
    description: "Sympathisches Gruppenfoto des Elbhaar Stylistenteams in Arbeitskleidung."
  },
  {
    id: "gallery-products",
    label: "L'Oréal Products Showcase",
    category: "Galerie / Produkte",
    dimensions: "1080 × 1080 px",
    aspectRatio: "1/1",
    description: "Ästhetisches Arrangement der verwendeten L'Oréal Professionnel Produkte im Verkaufsregal."
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Elbhaar Salon Ambiente",
    category: "salon",
    placeholderLabel: "Salon Interior",
    recommendedAspect: "4/3",
    recommendedResolution: "1200 × 900 px",
    description: "Lichtdurchfluteter Bedienplatz mit warmen Holz- & Goldakzenten.",
    defaultCaption: "Modernes skandinavisches Saloninterieur in Hamburg-Eimsbüttel"
  },
  {
    id: "gal-2",
    title: "Perfekte Foliensträhnen & Glossing",
    category: "coloring",
    placeholderLabel: "Hair Coloring",
    recommendedAspect: "1/1",
    recommendedResolution: "1080 × 1080 px",
    description: "Feine, nahtlose Strähnen für kühles Blond und natürlichen Glanz.",
    defaultCaption: "Ansatz-Strähnen Folien inkl. L'Oréal Professionnel Veredelung"
  },
  {
    id: "gal-3",
    title: "Typgerechter Präsizionshaarschnitt",
    category: "cuts",
    placeholderLabel: "Haircuts & Styling",
    recommendedAspect: "1/1",
    recommendedResolution: "1080 × 1080 px",
    description: "Fließende Stufen und gesunde Spitzen mit modernem Finish.",
    defaultCaption: "Damen Haarschnitt & Föhnstyling"
  },
  {
    id: "gal-4",
    title: "Farbe & Schnitt Transformation",
    category: "before_after",
    placeholderLabel: "Before / After Photos",
    recommendedAspect: "16/9",
    recommendedResolution: "1200 × 800 px",
    description: "Von mattem Ansatz zu lebendiger Farbdimension.",
    defaultCaption: "Vorher & Nachher Veredelung bei Elbhaar"
  },
  {
    id: "gal-5",
    title: "L'Oréal Professionnel Serie",
    category: "products",
    placeholderLabel: "Products Showcase",
    recommendedAspect: "1/1",
    recommendedResolution: "1080 × 1080 px",
    description: "Exklusive Salonserie für Tiefenpflege & Farbschutz.",
    defaultCaption: "Erstklassige Pflegeprodukte für spürbar gesundes Haar"
  },
  {
    id: "gal-6",
    title: "Elbhaar Friseur Team",
    category: "team",
    placeholderLabel: "Team Photo",
    recommendedAspect: "16/9",
    recommendedResolution: "1200 × 800 px",
    description: "Unsere meisterhaften Stylisten freuen sich auf Ihren Besuch.",
    defaultCaption: "Das Elbhaar Team in Hamburg-Eimsbüttel"
  },
  {
    id: "gal-7",
    title: "Strahlendes Kundenergebnis",
    category: "result",
    placeholderLabel: "Customer Result",
    recommendedAspect: "3/4",
    recommendedResolution: "1080 × 1350 px",
    description: "Volumen, Seidenglanz und natürliche Bewegung im Haar.",
    defaultCaption: "Langanhaltende Ergebnisse für jeden Tag"
  },
  {
    id: "gal-8",
    title: "Herren Cut & Barbershop Care",
    category: "cuts",
    placeholderLabel: "Men's Styling Result",
    recommendedAspect: "1/1",
    recommendedResolution: "1080 × 1080 px",
    description: "Präzise Konturen und zeitloser Look für den modernen Mann.",
    defaultCaption: "Herren Haarschnitt & Verwöhnprogramm"
  }
];
