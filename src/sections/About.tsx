import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code, Database, BarChart3 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { icon: Code, label: '3+ Projects Built', value: '3+' },
  { icon: Database, label: 'API-Driven Architecture', value: 'API' },
  { icon: BarChart3, label: 'Data-Focused Engineering', value: 'Data' },
];

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const paragraphsRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Image animation
      gsap.fromTo(
        imageRef.current,
        { opacity: 0, x: '-8vw', scale: 0.98 },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Heading animation
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Paragraphs animation
      const paragraphs = paragraphsRef.current?.querySelectorAll('p');
      if (paragraphs) {
        gsap.fromTo(
          paragraphs,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 70%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // Stats animation
      const statItems = statsRef.current?.querySelectorAll('.stat-item');
      const statRules = statsRef.current?.querySelectorAll('.stat-rule');
      
      if (statItems) {
        gsap.fromTo(
          statItems,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: statsRef.current,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      if (statRules) {
        gsap.fromTo(
          statRules,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power2.out',
            transformOrigin: 'left center',
            scrollTrigger: {
              trigger: statsRef.current,
              start: 'top 85%',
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
      id="about"
      className="relative w-full py-20 lg:py-32 bg-dark-bg z-20"
    >
      <div className="section-container">
        <div className="section-inner">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left - Image */}
            <div
              ref={imageRef}
              className="relative aspect-[4/5] max-w-md mx-auto lg:mx-0 opacity-0"
            >
              <div className="absolute inset-0 border border-white/20 p-3">
                <div className="w-full h-full bg-gradient-to-br from-electric-blue/10 via-dark-secondary to-electric-purple/10 flex items-center justify-center">
                  {/* Abstract profile placeholder */}
                  <div className="relative">
                    <div className="w-32 h-32 lg:w-48 lg:h-48 border-2 border-electric-blue/30 rotate-45 animate-pulse-glow" />
                    <div className="absolute inset-0 w-32 h-32 lg:w-48 lg:h-48 border-2 border-electric-purple/20 -rotate-12 animate-float" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                      <span className="text-4xl lg:text-6xl font-heading font-bold text-electric-blue/50">HTA</span>
                    </div>
                  </div>
                </div>
              </div>
              {/* Decorative corner */}
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-r-2 border-b-2 border-electric-blue/30" />
            </div>

            {/* Right - Content */}
            <div ref={contentRef}>
              <h2
                ref={headingRef}
                className="heading-lg text-white mb-6 opacity-0"
              >
                ABOUT ME
              </h2>

              <div ref={paragraphsRef} className="space-y-4 mb-10">
                <p className="text-text-secondary leading-relaxed opacity-0">
                  I&apos;m a Python developer focused on building reliable backend systems 
                  and data pipelines. With a strong foundation in software engineering 
                  principles, I specialize in creating scalable architectures that can 
                  handle high-traffic applications.
                </p>
                <p className="text-text-secondary leading-relaxed opacity-0">
                  I like clean architecture, measurable performance, and working with 
                  teams that care about craft. My approach combines technical excellence 
                  with practical problem-solving to deliver solutions that stand the test 
                  of time.
                </p>
              </div>

              {/* Stats */}
              <div ref={statsRef} className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {stats.map((stat, index) => (
                  <div key={index} className="stat-item opacity-0">
                    <div className="stat-rule h-px bg-electric-blue mb-4 origin-left" />
                    <div className="flex items-center gap-3">
                      <stat.icon className="w-5 h-5 text-electric-blue" />
                      <span className="text-sm font-medium">{stat.label}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
