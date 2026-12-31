import { testimonials } from "@/lib/content";
import { Reveal } from "../ui/Motion";
import { Section } from "../ui/Section";
import { Carousel } from "./Carousel";

export function Testimonials() {
  if (!testimonials.length) return null;
  return (
    <Section id="testimonials" title="What colleagues say">
      <Reveal><Carousel items={testimonials} /></Reveal>
    </Section>
  );
}
