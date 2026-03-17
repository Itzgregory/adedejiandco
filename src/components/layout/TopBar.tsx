import React from "react";
import { MapPin, Phone, Clock } from "lucide-react";

export function TopBar() {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 hidden lg:block bg-primary text-white">
      <div className="container-custom w-full flex flex-row gap-10 items-center justify-between py-3 text-xs font-light">
        <div className="flex flex-row gap-1 items-center">
          <MapPin size={16} className="shrink-0" />
          <span>123, Adedeji House, 23rd Floor, Lagos, Nigeria</span>
        </div>
        <div className="flex flex-row items-center gap-4">
          <div className="flex flex-row items-center gap-2">
            <Phone size={16} className="shrink-0" />
            <span>(234) 801-234-5678</span>
          </div>
          <div className="w-px h-4 bg-white/40" />
          <div className="flex flex-row items-center gap-2">
            <Clock size={16} className="shrink-0" />
            <span>9AM – 6PM</span>
          </div>
        </div>
      </div>
    </div>
  );
}
