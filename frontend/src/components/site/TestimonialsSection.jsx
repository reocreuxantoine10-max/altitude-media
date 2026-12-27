import { useRef, useState } from "react";
import FloatingTestimonialCard from "@/components/site/FloatingTestimonialCard";
import TestimonialRow from "@/components/site/TestimonialRow";

export default function TestimonialsSection({ testimonials }) {
  const listRef = useRef(null);
  const [activeId, setActiveId] = useState(null);
  const [activeTestimonial, setActiveTestimonial] = useState(null);
  const [cardTop, setCardTop] = useState(0);
  const [cardLeft, setCardLeft] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const setHorizontalPosition = (clientX) => {
    const listRect = listRef.current.getBoundingClientRect();
    const halfCardWidth = window.innerWidth * 0.125;
    const target = clientX || listRect.left + listRect.width / 2;
    setCardLeft(Math.min(Math.max(target, listRect.left + halfCardWidth), listRect.right - halfCardWidth));
  };

  const activate = (testimonial, row, clientX) => {
    const listRect = listRef.current.getBoundingClientRect();
    const rowRect = row.getBoundingClientRect();
    setCardTop(rowRect.top + rowRect.height / 2);
    setHorizontalPosition(clientX);
    setActiveId(testimonial.id);
    setActiveTestimonial(testimonial);
    setIsVisible(true);
  };

  const close = () => {
    setActiveId(null);
    setIsVisible(false);
  };

  const toggleAccordion = (testimonialId) => {
    setIsVisible(false);
    setActiveId((currentId) => currentId === testimonialId ? null : testimonialId);
  };

  return <section className="bg-surface px-4 pb-16 pt-6 font-editorial text-foreground md:px-10 md:pb-24">
    <div ref={listRef} onMouseLeave={() => window.innerWidth >= 1024 && close()} className="relative w-full border-t border-foreground/10">
      <header className="border-b border-foreground/10 py-6">
        <h2 className="max-w-4xl text-3xl font-semibold leading-[.88] tracking-[-.06em] normal-case md:text-4xl">What Our Clients Say</h2>
      </header>
      {testimonials.map((testimonial) => <TestimonialRow
        key={testimonial.id}
        testimonial={testimonial}
        isActive={activeId === testimonial.id}
        onActivate={(row, clientX) => activate(testimonial, row, clientX)}
        onMove={setHorizontalPosition}
        onClose={close}
        onToggle={() => toggleAccordion(testimonial.id)}
      />)}
      <FloatingTestimonialCard testimonial={activeTestimonial} top={cardTop} left={cardLeft} visible={isVisible} />
    </div>
  </section>;
}