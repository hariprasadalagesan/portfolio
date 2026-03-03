import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Code2, 
  Database, 
  LineChart, 
  LayoutDashboard,
  Search,
  Hammer,
  Rocket
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    number: '01',
    icon: Code2,
    title: 'Backend API Development',
    description: 'Secure, documented, and tested APIs that fit your product. From RESTful endpoints to GraphQL, I build robust backends that scale.',
  },
  {
    number: '02',
    icon: Database,
    title: 'Database Architecture',
    description: 'Schema design, indexing, and query optimization. I ensure your data layer performs under load and grows with your business.',
  },
  {
    number: '03',
    icon: LineChart,
    title: 'Data Analytics Solutions',
    description: 'ETL pipelines, reporting, and actionable dashboards. Transform raw data into insights that drive decisions.',
  },
  {
    number: '04',
    icon: LayoutDashboard,
    title: 'Business Intelligence Dashboards',
    description: 'Clear visualizations that help teams make decisions. Interactive dashboards with real-time data updates.',
  },
];

const process = [
  { icon: Search, title: 'Discover', description: 'Understand requirements' },
  { icon: Hammer, title: 'Build', description: 'Develop with precision' },
  { icon: Rocket, title: 'Deliver', description: 'Deploy and optimize' },
];

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const processRef = useRef<HTMLDivElement>(null);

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

      // Service rows animation
      const serviceRows = servicesRef.current?.querySelectorAll('.service-row');
      const serviceRules = servicesRef.current?.querySelectorAll('.service-rule');
      
      if (serviceRows) {
        gsap.fromTo(
          serviceRows,
          { opacity: 0, x: '-6vw' },
          {
            opacity: 1,
            x: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: servicesRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      if (serviceRules) {
        gsap.fromTo(
          serviceRules,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power2.out',
            transformOrigin: 'left center',
            scrollTrigger: {
              trigger: servicesRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // Process boxes animation
      const processBoxes = processRef.current?.querySelectorAll('.process-box');
      const processLines = processRef.current?.querySelectorAll('.process-line');
      
      if (processBoxes) {
        gsap.fromTo(
          processBoxes,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.12,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: processRef.current,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      if (processLines) {
        gsap.fromTo(
          processLines,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.6,
            stagger: 0.12,
            ease: 'power2.out',
            transformOrigin: 'left center',
            scrollTrigger: {
              trigger: processRef.current,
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
      id="services"
      className="relative w-full py-20 lg:py-32 bg-dark-secondary z-20"
    >
      <div className="section-container">
        <div className="section-inner">
          {/* Header */}
          <div ref={headingRef} className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-16 opacity-0">
            <h2 className="heading-lg text-white">SERVICES</h2>
            <p className="text-text-secondary max-w-md">
              I work with startups and teams to ship backend systems that are easy to maintain and scale.
            </p>
          </div>

          {/* Services List */}
          <div ref={servicesRef} className="space-y-0 mb-16">
            {services.map((service, index) => (
              <div key={index} className="service-row opacity-0">
                <div className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start">
                  {/* Number */}
                  <div className="lg:col-span-1">
                    <span className="font-mono text-sm text-electric-blue">{service.number}</span>
                  </div>
                  
                  {/* Icon & Title */}
                  <div className="lg:col-span-3 flex items-center gap-3">
                    <service.icon className="w-5 h-5 text-text-secondary" />
                    <h3 className="font-heading font-bold text-lg">{service.title}</h3>
                  </div>
                  
                  {/* Description */}
                  <div className="lg:col-span-8">
                    <p className="text-text-secondary text-sm leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
                <div className="service-rule h-px bg-white/10 origin-left" />
              </div>
            ))}
          </div>

          {/* Process */}
          <div>
            <h3 className="text-micro text-text-secondary mb-8">MY PROCESS</h3>
            <div ref={processRef} className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {process.map((step, index) => (
                <div key={index} className="process-box border border-white/20 p-6 relative opacity-0">
                  <div className="process-line absolute top-0 left-0 right-0 h-1 bg-electric-blue origin-left" />
                  <step.icon className="w-6 h-6 text-electric-blue mb-4" />
                  <h4 className="font-heading font-bold text-lg mb-2">{step.title}</h4>
                  <p className="text-sm text-text-secondary">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
