import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Server, 
  Database, 
  BarChart3, 
  Layers, 
  Cpu, 
  Zap 
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const skillCategories = [
  {
    icon: Server,
    title: 'Backend',
    skills: ['Python', 'FastAPI', 'SQL', 'REST APIs', 'Authentication', 'JWT'],
  },
  {
    icon: BarChart3,
    title: 'Data & Analytics',
    skills: ['Pandas', 'NumPy', 'Power BI', 'MS Excel', 'Data Visualization'],
  },
  {
    icon: Database,
    title: 'Database',
    skills: ['PostgreSQL', 'MySQL', 'Redis', 'Database Design', 'Query Optimization'],
  },
  {
    icon: Layers,
    title: 'System Design',
    skills: ['Microservices', 'API Gateway', 'Load Balancing', 'Caching Strategies'],
  },
  {
    icon: Cpu,
    title: 'DevOps',
    skills: ['Docker', 'Git', 'CI/CD', 'AWS Basics', 'Linux'],
  },
  {
    icon: Zap,
    title: 'Performance',
    skills: ['Code Optimization', 'Async Programming', 'Caching', 'Profiling'],
  },
];

export function Skills() {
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
      const cards = cardsRef.current?.querySelectorAll('.skill-card');
      if (cards) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 24, scale: 0.985 },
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
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative w-full py-20 lg:py-32 bg-dark-bg z-20"
    >
      <div className="section-container">
        <div className="section-inner">
          {/* Header */}
          <div ref={headingRef} className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-12 opacity-0">
            <h2 className="heading-lg text-white">SKILLS</h2>
            <p className="text-text-secondary max-w-md">
              A practical toolkit for building, deploying, and optimizing systems.
            </p>
          </div>

          {/* Skills Grid */}
          <div
            ref={cardsRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {skillCategories.map((category, index) => (
              <div
                key={index}
                className="skill-card group border border-white/20 p-6 transition-all duration-200 hover:border-electric-blue/50 hover:-translate-y-1 opacity-0"
              >
                {/* Icon */}
                <div className="mb-4">
                  <category.icon className="w-6 h-6 text-electric-blue transition-transform duration-200 group-hover:scale-110" />
                </div>

                {/* Title */}
                <h3 className="font-heading font-bold text-lg mb-4">
                  {category.title}
                </h3>

                {/* Skills List */}
                <ul className="space-y-2">
                  {category.skills.map((skill, skillIndex) => (
                    <li
                      key={skillIndex}
                      className="text-sm text-text-secondary flex items-center gap-2"
                    >
                      <span className="w-1 h-1 bg-electric-blue/50 rounded-full" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
