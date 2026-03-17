import harrisonImg  from "../assets/images/harrison.jpg";
import elizabethImg from "../assets/images/elizabeth.jpg";
import michaelImg   from "../assets/images/michael.jpg";
import sarahImg     from "../assets/images/sarah.jpg";

export const PARTNERS = [
  { name: "Emeka Adedeji",    role: "Founding Partner",    image: harrisonImg  },
  { name: "Chidinma Obi",     role: "Founding Partner",    image: elizabethImg },
  { name: "Femi Bello",       role: "Managing Partner",    image: michaelImg   },
  { name: "Adaeze Nwosu",     role: "Partner, Litigation", image: sarahImg     },
] as const;