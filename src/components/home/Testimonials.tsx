import { TESTIMONIALS } from "@/data/testimonials";
import { TestimonialItem } from "./TestimonialItem";


export function Testimonials() {
  return (
    <section className="py-24 bg-background-alt">
      <div className="grid lg:grid-cols-3 gap-10 lg:gap-4">
        {TESTIMONIALS.map((testimonial, i) => (
          <TestimonialItem key={testimonial.id} testimonial={testimonial} index={i} />
        ))}
      </div>
    </section>
  );
}