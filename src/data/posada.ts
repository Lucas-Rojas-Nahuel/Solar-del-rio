import heroImage from "../assets/solar-hero.avif";
import roomImage from "../assets/habitacion.avif";
import apartmentImage from "../assets/departamento.avif";
import type { IconName } from "../components/ui/Icon";
 

export interface UnitItem {
  title: string;
  description: string;
  image: string;
  alt: string;
  capacity: string;
  features: [IconName, string][];
  button: string;
}

export interface AmenityItem {
  icon: IconName;
  title: string;
  description: string;
}

export interface ReviewItem {
  text: string;
  name: string;
  origin: string;
  initial: string;
}

export const SITE_LINKS = {
  mapsDirections:
    "https://www.google.com/maps/search/?api=1&query=Solar+del+R%C3%ADo%2C+Santa+Rita+762%2C+Esquina%2C+Corrientes",
  mapsReview:
    "https://search.google.com/local/writereview?placeid=ChIJ8ba0_uGLTJQR6kWtpGkt6OI",
  instagram: "https://instagram.com/solardelriocorriente",
};

export const HERO_DATA = {
  image: heroImage,
  alt: "Galería colonial restaurada con pisos en damero, columnas de hierro y pileta",
  badgeCity: "Esquina, Corrientes",
  badgeHighlight: "A pasos del centro",
  title: "Tu lugar de descanso y naturaleza en el corazón de Esquina",
  subtitle:
    "Casona histórica reciclada a pasos del centro de Esquina. Habitaciones amplias con entrepiso, patio colonial, pileta y desayuno incluido.",
};

export const NAV_LINKS = [
  { href: "#alojamiento", label: "Alojamiento" },
  { href: "#servicios", label: "Servicios" },
  { href: "#ubicacion", label: "Ubicación" },
  { href: "#resenas", label: "Reseñas" },
];

export const UNITS: UnitItem[] = [
  {
    title: "Habitaciones Familiares con Entrepiso",
    description:
      "Dormitorios tipo dúplex con techos altos y entrepiso de madera: amplitud y privacidad para compartir en familia.",
    image: roomImage,
    alt: "Habitación familiar de techos altos con cama doble y entrepiso de madera",
    capacity: "4 a 5 huéspedes · Dúplex",
    features: [
      ["patio", "Entrepiso de madera"],
      ["wind", "Aire acondicionado"],
      ["bath", "Baño privado"],
      ["coffee", "Desayuno incluido"],
    ],
    button: "Consultar habitación dúplex",
  },
  {
    title: "Habitaciones Amplias & Kitchenette",
    description:
      "Ventanales coloniales, comedor dentro de la habitación y lámparas de fibras naturales con vistas al patio de la casona.",
    image: apartmentImage,
    alt: "Habitación amplia con comedor, kitchenette equipada y vista al patio",
    capacity: "Ambientes amplios · Vista al patio",
    features: [
      ["kitchen", "Heladera y microondas"],
      ["coffee", "Pava eléctrica"],
      ["utensils", "Mesa de comedor"],
      ["patio", "Vista al patio"],
    ],
    button: "Consultar esta habitación",
  },
];

export const AMENITIES: AmenityItem[] = [
  {
    icon: "patio",
    title: "Galería y patio colonial",
    description:
      "Pisos en damero, columnas de hierro y rincones llenos de historia.",
  },
  {
    icon: "pool",
    title: "Pileta y solárium",
    description:
      "Un refrescante oasis de cielo azul en el corazón de la casona.",
  },
  {
    icon: "coffee",
    title: "Salón desayunador",
    description: "Desayuno casero incluido cada mañana en un ambiente cálido.",
  },
  {
    icon: "grill",
    title: "Quincho con parrilla",
    description: "Un espacio compartido para reunirse y disfrutar sin apuro.",
  },
  {
    icon: "parking",
    title: "Estacionamiento privado",
    description: "Gratuito y dentro del predio para mayor tranquilidad.",
  },
  {
    icon: "wifi",
    title: "Aire acondicionado y Wi-Fi",
    description: "Comodidad y conexión en todas nuestras unidades.",
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    text: "Nos recibieron con una calidez enorme. Todo estaba impecable y el desayuno casero fue el mejor comienzo para cada día.",
    name: "Mariana y familia",
    origin: "Rosario, Santa Fe",
    initial: "M",
  },
  {
    text: "La pileta y el jardín son aún más lindos que en las fotos. Un lugar tranquilo, ideal para descansar después de recorrer Esquina.",
    name: "Gonzalo P.",
    origin: "Buenos Aires",
    initial: "G",
  },
  {
    text: "La ubicación es excelente: cerca del centro pero muy silenciosa. Destacamos la limpieza y la atención de sus dueños.",
    name: "Lucía y Andrés",
    origin: "Paraná, Entre Ríos",
    initial: "L",
  },
];
