
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export const INFO = [
  { icon: MapPin, label: "Address",       value: "123 Adedeji House, 23rd Floor\nLagos, Nigeria",  href: undefined },
  { icon: Phone,  label: "Phone",         value: "(234) 801-234-5678",                              href: "tel:+2348012345678" },
  { icon: Mail,   label: "Email",         value: "contact@adedejiandco.com",                        href: "mailto:contact@adedejiandco.com" },
  { icon: Clock,  label: "Office Hours",  value: "Monday – Friday\n9:00 AM – 6:00 PM",             href: undefined },
] as const;