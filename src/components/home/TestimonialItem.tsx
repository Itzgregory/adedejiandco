import { TestimonialType } from "@/data/testimonials";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { MessageSquareQuote } from "lucide-react";


interface TestimonialItemProps {
  testimonial: TestimonialType; 
  index: number;
}

export function TestimonialItem({ testimonial, index }: TestimonialItemProps) {
  const ref = useScrollReveal<HTMLDivElement>(index * 100);
  
  return (
    <div ref={ref} className="animate-on-scroll">
      <div className="container-custom">
        <MessageSquareQuote
          size={48}
          strokeWidth={1}
          className="text-accent mb-8"
        />
        <blockquote className="font-serif text-sm text-primary leading-relaxed mb-8">
          {testimonial.quote}
        </blockquote>
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden shrink-0">
            <img
              src={testimonial.avatar}
              alt={testimonial.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="text-left">
            <div className="font-medium text-foreground">{testimonial.name}</div>
            <div className="text-sm text-muted-foreground">{testimonial.role}</div>
          </div>
        </div>
      </div>
    </div>
  );
}