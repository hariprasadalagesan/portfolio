import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

type ProjectCategory = 'all' | 'backend' | 'data' | 'analytics';

interface Project {
  id: string;
  title: string;
  category: ProjectCategory[];
  description: string;
  tags: string[];
  github: string;
  caseStudy: string;
  featured: boolean;
}

const projects: Project[] = [
  {
    id: 'ecommerce-analytics',
    title: 'E-Commerce Analytics Platform',
    category: ['backend', 'data', 'analytics'],
    description: 'A comprehensive analytics backend for an e-commerce platform featuring real-time dashboards, automated reporting, and scalable data pipelines.',
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'Pandas'],
    github: 'https://github.com/hariprasadta/ecommerce-analytics',
    caseStudy: '/projects/ecommerce-analytics',
    featured: true,
  },
  {
    id: 'api-gateway',
    title: 'API Gateway Service',
    category: ['backend'],
    description: 'A high-performance API gateway built with FastAPI, featuring authentication, rate limiting, request routing, and comprehensive logging.',
    tags: ['Python', 'FastAPI', 'JWT', 'Docker', 'Nginx'],
    github: 'https://github.com/hariprasadta/api-gateway',
    caseStudy: '/projects/api-gateway',
    featured: true,
  },
  {
    id: 'data-pipeline',
    title: 'Data Pipeline Automation',
    category: ['data', 'analytics'],
    description: 'An automated ETL pipeline system that extracts data from multiple sources, transforms it for analysis, and loads it into data warehouses.',
    tags: ['Python', 'Pandas', 'Airflow', 'PostgreSQL', 'AWS'],
    github: 'https://github.com/hariprasadta/data-pipeline',
    caseStudy: '/projects/data-pipeline',
    featured: true,
  },
  {
    id: 'task-management',
    title: 'Task Management API',
    category: ['backend'],
    description: 'A RESTful API for task management with real-time updates, user authentication, and team collaboration features.',
    tags: ['Python', 'FastAPI', 'MongoDB', 'WebSocket'],
    github: 'https://github.com/hariprasadta/task-management',
    caseStudy: '/projects/task-management',
    featured: false,
  },
  {
    id: 'weather-dashboard',
    title: 'Weather Data Dashboard',
    category: ['data', 'analytics'],
    description: 'A dashboard that aggregates weather data from multiple sources and provides visualizations and historical analysis.',
    tags: ['Python', 'Flask', 'D3.js', 'API Integration'],
    github: 'https://github.com/hariprasadta/weather-dashboard',
    caseStudy: '/projects/weather-dashboard',
    featured: false,
  },
  {
    id: 'chat-backend',
    title: 'Real-time Chat Backend',
    category: ['backend'],
    description: 'A scalable chat backend with WebSocket support, message persistence, and group chat functionality.',
    tags: ['Python', 'FastAPI', 'WebSocket', 'Redis', 'PostgreSQL'],
    github: 'https://github.com/hariprasadta/chat-backend',
    caseStudy: '/projects/chat-backend',
    featured: false,
  },
];

const filters: { label: string; value: ProjectCategory }[] = [
  { label: 'All', value: 'all' },
  { label: 'Backend', value: 'backend' },
  { label: 'Data', value: 'data' },
  { label: 'Analytics', value: 'analytics' },
];

export function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter(p => p.category.includes(activeFilter));

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      const cards = gridRef.current?.querySelectorAll('.project-card');
      if (cards && cards.length > 0) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: gridRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, [activeFilter]);

  return (
    <main className="relative min-h-screen bg-dark-bg pt-24 lg:pt-32">
      <div className="section-container">
        <div className="section-inner">
          {/* Header */}
          <div ref={headerRef} className="mb-12 opacity-0">
            <h1 className="heading-lg text-white mb-4">PROJECTS</h1>
            <p className="text-text-secondary max-w-xl">
              A collection of my work in backend development, data engineering, and analytics.
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-3 mb-12">
            {filters.map((filter) => (
              <button
                key={filter.value}
                onClick={() => setActiveFilter(filter.value)}
                className={`px-4 py-2 text-sm font-mono tracking-wider uppercase border transition-all duration-200 ${
                  activeFilter === filter.value
                    ? 'border-electric-blue text-electric-blue'
                    : 'border-white/20 text-text-secondary hover:border-white/50 hover:text-white'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div
            ref={gridRef}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="project-card group border border-white/20 p-6 transition-all duration-200 hover:border-electric-blue/50 hover:-translate-y-1 opacity-0"
              >
                {/* Featured badge */}
                {project.featured && (
                  <div className="mb-4">
                    <span className="text-micro text-electric-blue">FEATURED</span>
                  </div>
                )}

                {/* Title */}
                <h3 className="font-heading font-bold text-lg mb-3 group-hover:text-electric-blue transition-colors">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-text-secondary text-sm leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.slice(0, 3).map((tag, index) => (
                    <Badge key={index} variant="outline">
                      {tag}
                    </Badge>
                  ))}
                  {project.tags.length > 3 && (
                    <Badge variant="outline">+{project.tags.length - 3}</Badge>
                  )}
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <Link to={project.caseStudy}>
                    <Button size="sm">
                      Case Study
                      <ArrowRight className="w-3 h-3 ml-1" />
                    </Button>
                  </Link>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="outline" size="sm">
                      <Github className="w-3 h-3 mr-1" />
                      Code
                    </Button>
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Empty state */}
          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="text-text-secondary">No projects found in this category.</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
