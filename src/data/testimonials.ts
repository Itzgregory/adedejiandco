import james from "@/assets/images/james.jpg";
import sarah from "@/assets/images/sarah.jpg";
import michael from "@/assets/images/michael.jpg";

export interface TestimonialType {
  id: number;
  quote: string;
  name: string;
  role: string;
  avatar: string;
}

export const TESTIMONIALS = [
  {
    id: 1,
    quote:
      "Adedeji & Co.'s counsel was instrumental in navigating our $2B acquisition. Their strategic insight and meticulous attention to detail made all the difference in achieving a successful outcome.",
    name: "James Crawford",
    role: "CEO, Crawford Industries",
    avatar: james,
  },
  {
    id: 2,
    quote:
      "The Adedeji & Co. team provided exceptional legal guidance during a complex corporate restructuring. Their professionalism, responsiveness, and deep legal expertise exceeded our expectations.",
    name: "Laura Bennett",
    role: "Managing Partner, Bennett Legal Consulting",
    avatar: sarah,
  },
  {
    id: 3,
    quote:
      "From contract negotiations to risk assessment, Adedeji & Co. demonstrated outstanding legal acumen. Their proactive approach helped us close critical deals with confidence and clarity.",
    name: "Michael Turner",
    role: "Founder, Turner & Co. Developments",
    avatar: michael,
  },
] as const;
