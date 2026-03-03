import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Download, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const verticalLabelsRef = useRef<HTMLDivElement>(null);
  const bottomInfoRef = useRef<HTMLDivElement>(null);
  const borderRuleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Auto-play entrance animation on load
      const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

      // Portrait entrance
      tl.fromTo(
        portraitRef.current,
        { opacity: 0, scale: 1.06, x: '-6vw' },
        { opacity: 1, scale: 1, x: 0, duration: 1 },
        0
      );

      // Headline lines stagger
      const headlineLines = headlineRef.current?.querySelectorAll('.headline-line');
      if (headlineLines) {
        tl.fromTo(
          headlineLines,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.08 },
          0.2
        );
      }

      // Subheadline
      tl.fromTo(
        subheadlineRef.current,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.6 },
        0.5
      );

      // CTAs
      tl.fromTo(
        ctaRef.current,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.6 },
        0.6
      );

      // Vertical labels
      tl.fromTo(
        verticalLabelsRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.8 },
        0.7
      );

      // Bottom info
      tl.fromTo(
        bottomInfoRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.8 },
        0.8
      );

      // Border rule
      tl.fromTo(
        borderRuleRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 1, transformOrigin: 'left center' },
        0.9
      );

      // Scroll-driven exit animation (pinned)
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            // Reset all elements to visible when scrolling back to top
            gsap.set([portraitRef.current, headlineRef.current, subheadlineRef.current, ctaRef.current, verticalLabelsRef.current, bottomInfoRef.current], {
              opacity: 1,
              x: 0,
              y: 0,
            });
            gsap.set(borderRuleRef.current, { scaleX: 1 });
          },
        },
      });

      // EXIT phase (70% - 100%)
      scrollTl.fromTo(
        portraitRef.current,
        { x: 0, opacity: 1 },
        { x: '-12vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        headlineRef.current,
        { x: 0, opacity: 1 },
        { x: '10vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        [subheadlineRef.current, ctaRef.current, bottomInfoRef.current],
        { y: 0, opacity: 1 },
        { y: '-6vh', opacity: 0, ease: 'power2.in' },
        0.72
      );

      scrollTl.fromTo(
        verticalLabelsRef.current,
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.75
      );

      scrollTl.fromTo(
        borderRuleRef.current,
        { scaleX: 1 },
        { scaleX: 0, transformOrigin: 'left center', ease: 'power2.in' },
        0.78
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen bg-dark-bg overflow-hidden z-10"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />
        
        {/* Floating geometric shapes */}
        <div className="absolute top-1/4 right-1/4 w-64 h-64 border border-electric-blue/10 rotate-45 animate-float opacity-20" />
        <div className="absolute bottom-1/3 left-1/3 w-48 h-48 border border-electric-purple/10 rotate-12 animate-float animation-delay-500 opacity-20" />
        
        {/* Gradient orbs */}
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-electric-blue/5 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-electric-purple/5 rounded-full blur-3xl animate-pulse-glow animation-delay-300" />
      </div>

      {/* Portrait Image (Left Side) */}
      <div
        ref={portraitRef}
        className="absolute left-0 top-0 w-full lg:w-[52vw] h-[50vh] lg:h-full opacity-0"
      >
        <div className="relative w-full h-full">
          {/* Abstract tech visualization instead of portrait */}
          <div className="absolute inset-0 bg-gradient-to-br from-electric-blue/20 via-transparent to-electric-purple/20">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative w-full h-full">
                {/* Code-like decorative elements */}
                <div className="absolute top-1/4 left-1/4 text-electric-blue/30 font-mono text-xs whitespace-pre">
                  {`def build_system():
    return Scalable()`}
                </div>
                <div className="absolute bottom-1/3 right-1/4 text-electric-purple/30 font-mono text-xs whitespace-pre">
                  {`class Backend:
    pass`}
                </div>
                {/* Central geometric shape */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="w-48 h-48 lg:w-72 lg:h-72 border border-electric-blue/30 rotate-45 animate-pulse-glow" />
                  <div className="absolute inset-0 w-48 h-48 lg:w-72 lg:h-72 border border-electric-purple/20 -rotate-12 animate-float" />
                </div>
              </div>
            </div>
          </div>
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-dark-bg hidden lg:block" />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-transparent lg:hidden" />
        </div>
      </div>

      {/* Right Content Area */}
      <div className="absolute lg:left-[52vw] top-[50vh] lg:top-0 w-full lg:w-[48vw] h-auto lg:h-full flex flex-col justify-center px-6 sm:px-8 lg:px-12 py-8 lg:py-0">
        {/* Headline */}
        <div ref={headlineRef} className="mb-6">
          <h1 className="heading-xl text-white">
            <span className="headline-line block">ENGINEERING</span>
            <span className="headline-line block">SCALABLE BACKEND</span>
            <span className="headline-line block text-electric-blue">SYSTEMS</span>
          </h1>
        </div>

        {/* Subheadline */}
        <p
          ref={subheadlineRef}
          className="text-text-secondary text-base lg:text-lg max-w-md mb-8 opacity-0"
        >
          I design and build high-performance APIs, data-driven systems, and 
          scalable backend solutions.
        </p>

        {/* CTAs */}
        <div ref={ctaRef} className="flex flex-wrap gap-4 mb-12 opacity-0">
          <Link to="/projects">
            <Button>
              View Projects
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
          <a href="/resume.pdf" download>
            <Button variant="ghost">
              <Download className="w-4 h-4 mr-2" />
              Download Resume
            </Button>
          </a>
          <a href="/#contact">
            <Button variant="outline">
              <Calendar className="w-4 h-4 mr-2" />
              Book a Call
            </Button>
          </a>
        </div>

        {/* Bottom Info */}
        <div ref={bottomInfoRef} className="opacity-0">
          <div className="grid grid-cols-3 gap-6 max-w-md">
            <div>
              <p className="text-micro text-text-secondary mb-1">Location</p>
              <p className="text-sm font-medium">Kerala, India</p>
            </div>
            <div>
              <p className="text-micro text-text-secondary mb-1">Experience</p>
              <p className="text-sm font-medium">3+ Years</p>
            </div>
            <div>
              <p className="text-micro text-text-secondary mb-1">Availability</p>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-sm font-medium">Open to Work</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Vertical Labels */}
      <div ref={verticalLabelsRef} className="hidden lg:block opacity-0">
        <span 
          className="absolute left-[2vw] top-1/2 -translate-y-1/2 text-micro text-text-secondary whitespace-nowrap"
          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg) translateY(50%)' }}
        >
          PYTHON DEVELOPER
        </span>
        <span 
          className="absolute right-[2vw] top-1/2 -translate-y-1/2 text-micro text-text-secondary whitespace-nowrap"
          style={{ writingMode: 'vertical-rl' }}
        >
          SOFTWARE ENGINEER
        </span>
      </div>

      {/* Bottom Border Rule */}
      <div
        ref={borderRuleRef}
        className="absolute bottom-[8vh] left-0 right-0 h-px bg-white/20 origin-left"
      />
    </section>
  );
}
