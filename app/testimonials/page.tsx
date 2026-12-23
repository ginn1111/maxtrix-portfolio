import { TestimonialDeck } from "@/components/testimonials/testimonial-deck";
import { TESTIMONIALS } from "@/data/testimonials";

export default function TestimonialsPage() {
  return <TestimonialDeck items={TESTIMONIALS} />;
}
