import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Button } from "../ui/Button";

type CaseStudy = {
  id: string;
  image: string;
  category: string;
  title: string;
  excerpt: string;
};

interface CaseCardProps {
  cs: CaseStudy;
  delay: number;
  href?: string; // Optional href to be passed from parent
}

export function CaseCard({ cs, delay, href }: CaseCardProps) {
  const ref = useScrollReveal<HTMLDivElement>(delay);
  
  return (
    <div ref={ref} className="animate-on-scroll">
      <div className="w-full h-full flex flex-col group bg-card/10 p-4 rounded-lg border border-accent/40 card-hover">
        <div className="w-full aspect-[2/1] rounded-lg mb-6 relative overflow-hidden">
          <img
            src={cs.image}
            alt={cs.title}
            className="w-full h-full object-cover absolute group-hover:scale-105 transition-all duration-500 ease-in-out"
          />
        </div>
        <p className="text-accent mb-1 text-sm">{cs.category}</p>
        <h2 className="font-serif text-xl font-semibold text-white mb-3">{cs.title}</h2>
        <p className="text-gray-300 leading-relaxed text-sm mb-3 flex-1">{cs.excerpt}</p>
        <div className="mt-auto">
          <Button 
            variant="outline-white" 
            size="lg"
            href={href} 
          >
            View Details
          </Button>
        </div>
      </div>
    </div>
  );
}