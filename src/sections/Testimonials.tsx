import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    quote: "Hariprasad built our analytics pipeline end-to-end—fast, clean, and well-documented. His attention to detail and understanding of scalable architecture saved us months of development time.",
    author: 'Rahul Menon',
    role: 'Product Lead',
    company: 'TechStart Inc.',
  },
  {
    quote: "Reliable, detail-oriented, and always thinking about scalability. Hariprasad doesn't just write code—he builds systems that last. A true professional in every sense.",
    author: 'Anjali R.',
    role: 'Engineering Manager',
    company: 'DataFlow Systems',
  },
  {
    quote: "Delivered on time, with clear communication and solid architecture. The API gateway he built handles millions of requests daily without breaking a sweat.",
    author: 'Vivek S.',
    role: 'CTO',
    company: 'CloudScale Solutions',
  },
];

export function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Heading animation
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Cards animation
      const cards = cardsRef.current?.querySelectorAll('.testimonial-card');
      const rules = cardsRef.current?.querySelectorAll('.card-rule');
      
      if (cards) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 22, scale: 0.99 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.5,
            stagger: 0.12,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      if (rules) {
        gsap.fromTo(
          rules,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.6,
            stagger: 0.12,
            ease: 'power2.out',
            transformOrigin: 'left center',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="relative w-full py-20 lg:py-32 bg-dark-bg z-20"
    >
      <div className="section-container">
        <div className="section-inner">
          {/* Header */}
          <div ref={headingRef} className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-12 opacity-0">
            <h2 className="heading-lg text-white">TESTIMONIALS</h2>
            <p className="text-text-secondary max-w-md">
              Feedback from teams I&apos;ve worked with.
            </p>
          </div>

          {/* Testimonials Grid */}
          <div
            ref={cardsRef}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="testimonial-card border border-white/20 p-6 lg:p-8 relative opacity-0"
              >
                {/* Blue accent line */}
                <div className="card-rule absolute top-0 left-0 right-0 h-1 bg-electric-blue origin-left" />
                
                {/* Quote icon */}
                <Quote className="w-8 h-8 text-electric-blue/30 mb-4" />
                
                {/* Quote text */}
                <p className="text-white/90 leading-relaxed mb-6 text-sm lg:text-base">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                
                {/* Author */}
                <div className="mt-auto">
                  <p className="font-heading font-bold text-sm">
                    {testimonial.author}
                  </p>
                  <p className="text-text-secondary text-xs mt-1">
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
