import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Github, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    label: 'FEATURED PROJECT',
    title: 'E-COMMERCE ANALYTICS PLATFORM',
    description: 'A comprehensive analytics backend for an e-commerce platform—featuring real-time dashboards, automated reporting, and scalable data pipelines that process millions of transactions daily.',
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'Pandas'],
    image: 'analytics',
    github: 'https://github.com/hariprasadta/ecommerce-analytics',
    caseStudy: '/projects/ecommerce-analytics',
  },
  {
    id: 2,
    label: 'FEATURED PROJECT',
    title: 'API GATEWAY SERVICE',
    description: 'A high-performance API gateway built with FastAPI, featuring authentication, rate limiting, request routing, and comprehensive logging for microservices architecture.',
    tags: ['Python', 'FastAPI', 'JWT', 'Docker', 'Nginx'],
    image: 'gateway',
    github: 'https://github.com/hariprasadta/api-gateway',
    caseStudy: '/projects/api-gateway',
  },
  {
    id: 3,
    label: 'FEATURED PROJECT',
    title: 'DATA PIPELINE AUTOMATION',
    description: 'An automated ETL pipeline system that extracts data from multiple sources, transforms it for analysis, and loads it into data warehouses with scheduling and monitoring.',
    tags: ['Python', 'Pandas', 'Airflow', 'PostgreSQL', 'AWS'],
    image: 'pipeline',
    github: 'https://github.com/hariprasadta/data-pipeline',
    caseStudy: '/projects/data-pipeline',
  },
];

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const [currentProject, setCurrentProject] = useState(0);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  const project = projects[currentProject];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Create pinned scroll animation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        },
      });

      // ENTRANCE (0% - 30%)
      scrollTl.fromTo(
        imageRef.current,
        { x: '-60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      const animateItems = contentRef.current?.querySelectorAll('.animate-item');
      if (animateItems && animateItems.length > 0) {
        scrollTl.fromTo(
          animateItems,
          { x: '10vw', opacity: 0 },
          { x: 0, opacity: 1, stagger: 0.02, ease: 'none' },
          0.05
        );
      }

      // SETTLE (30% - 70%) - static

      // EXIT (70% - 100%)
      scrollTl.fromTo(
        imageRef.current,
        { x: 0, opacity: 1 },
        { x: '-10vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      if (animateItems && animateItems.length > 0) {
        scrollTl.fromTo(
          animateItems,
          { x: 0, opacity: 1 },
          { x: '10vw', opacity: 0, stagger: 0.02, ease: 'power2.in' },
          0.72
        );
      }
    }, section);

    return () => ctx.revert();
  }, [currentProject]);

  const nextProject = () => {
    setCurrentProject((prev) => (prev + 1) % projects.length);
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative w-full h-screen bg-dark-bg overflow-hidden z-30"
    >
      {/* Left Project Image */}
      <div
        ref={imageRef}
        className="absolute left-0 top-0 w-full lg:w-[56vw] h-[40vh] lg:h-full opacity-0"
      >
        <div className="relative w-full h-full">
          {/* Abstract project visualization */}
          <div className="absolute inset-0 bg-gradient-to-br from-electric-blue/15 via-dark-secondary to-electric-purple/10">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative">
                {/* Dynamic shape based on project */}
                {project.image === 'analytics' && (
                  <>
                    <div className="w-40 h-40 lg:w-64 lg:h-64 border border-electric-blue/40 rotate-12 animate-pulse-glow" />
                    <div className="absolute inset-0 w-40 h-40 lg:w-64 lg:h-64 border border-electric-purple/30 -rotate-6 animate-float" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-electric-blue/40 font-mono text-xs">
                      ANALYTICS
                    </div>
                  </>
                )}
                {project.image === 'gateway' && (
                  <>
                    <div className="w-40 h-40 lg:w-64 lg:h-64 border-2 border-electric-blue/40 rotate-45 animate-float" />
                    <div className="absolute inset-0 w-40 h-40 lg:w-64 lg:h-64 border border-electric-purple/30 rotate-0 animate-pulse-glow" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-electric-blue/40 font-mono text-xs">
                      GATEWAY
                    </div>
                  </>
                )}
                {project.image === 'pipeline' && (
                  <>
                    <div className="w-40 h-40 lg:w-64 lg:h-64 border border-electric-blue/40 -rotate-12 animate-float animation-delay-300" />
                    <div className="absolute inset-0 w-40 h-40 lg:w-64 lg:h-64 border-2 border-electric-purple/30 rotate-12 animate-pulse-glow" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-electric-blue/40 font-mono text-xs">
                      PIPELINE
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
          {/* Overlay gradients */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-dark-bg hidden lg:block" />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-transparent lg:hidden" />
        </div>
      </div>

      {/* Right Content Area */}
      <div
        ref={contentRef}
        className="absolute lg:left-[56vw] top-[40vh] lg:top-0 w-full lg:w-[44vw] h-auto lg:h-full flex flex-col justify-center px-6 sm:px-8 lg:px-12 py-8 lg:py-0"
      >
        {/* Label */}
        <span className="animate-item text-micro text-electric-blue mb-4 opacity-0">
          {project.label}
        </span>

        {/* Title */}
        <h2 className="animate-item heading-lg text-white mb-6 opacity-0">
          {project.title}
        </h2>

        {/* Description */}
        <p className="animate-item text-text-secondary leading-relaxed mb-8 max-w-md opacity-0">
          {project.description}
        </p>

        {/* Tags */}
        <div className="animate-item flex flex-wrap gap-2 mb-8 opacity-0">
          {project.tags.map((tag, index) => (
            <Badge key={index} variant="secondary">
              {tag}
            </Badge>
          ))}
        </div>

        {/* CTAs */}
        <div className="animate-item flex flex-wrap gap-4 mb-12 opacity-0">
          <Link to={project.caseStudy}>
            <Button variant="default">
              View Case Study
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
          <a href={project.github} target="_blank" rel="noopener noreferrer">
            <Button variant="outline">
              <Github className="w-4 h-4 mr-2" />
              GitHub
            </Button>
          </a>
        </div>

        {/* Project Navigation */}
        <div className="animate-item opacity-0">
          <div className="flex items-center justify-between max-w-xs">
            <button
              onClick={nextProject}
              className="text-sm text-text-secondary hover:text-white transition-colors flex items-center gap-2"
            >
              <ExternalLink className="w-4 h-4" />
              Next Project
            </button>
            <span className="font-mono text-sm text-text-secondary">
              {String(currentProject + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
            </span>
          </div>
          {/* Progress bar */}
          <div className="mt-4 h-1 bg-white/10 max-w-xs">
            <div
              className="h-full bg-electric-blue transition-all duration-300"
              style={{ width: `${((currentProject + 1) / projects.length) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
