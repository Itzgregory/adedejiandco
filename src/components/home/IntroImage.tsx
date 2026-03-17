import { useScrollReveal } from "../../hooks/useScrollReveal";
import { Nameplate } from "./Nameplate";
import { Badge } from "./Badge";
import headLawyer from "../../assets/images/head-lawyer.jpg";

export function IntroImage() {
  const right = useScrollReveal<HTMLDivElement>(200);

  return (
    <div ref={right} className="animate-on-scroll">
      <div className="relative">
        <div className="absolute -top-6 -right-6 w-full h-full border border-primary/20" />

        <div className="relative bg-secondary aspect-square overflow-hidden">
          <Nameplate name="Emeka Adedeji" title="Managing Partner" />
          <img
            src={headLawyer}
            alt="Emeka Adedeji — Managing Partner"
            className="w-full h-full object-cover"
          />
        </div>

        <Badge school="Nigerian Law School" year="Class of '92" />
      </div>
    </div>
  );
}