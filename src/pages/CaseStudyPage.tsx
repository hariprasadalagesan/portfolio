import { useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, Github, ExternalLink, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

gsap.registerPlugin(ScrollTrigger);

interface CaseStudy {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  problem: string;
  solution: string;
  architecture: string[];
  techStack: string[];
  performance: string[];
  github: string;
  liveUrl?: string;
}

const caseStudies: Record<string, CaseStudy> = {
  'ecommerce-analytics': {
    id: 'ecommerce-analytics',
    title: 'E-Commerce Analytics Platform',
    subtitle: 'Real-time analytics backend for high-volume e-commerce',
    description: 'A comprehensive analytics backend that processes millions of transactions daily, providing real-time insights and automated reporting for e-commerce businesses.',
    problem: 'The client needed a scalable analytics solution that could handle millions of daily transactions, provide real-time dashboards, and generate automated reports. Their existing system was slow, unreliable, and couldn\'t scale with their growing business.',
    solution: 'Built a high-performance analytics platform using FastAPI and PostgreSQL, with Redis caching for real-time data. Implemented automated ETL pipelines with Pandas for data transformation and created interactive dashboards using Power BI integration.',
    architecture: [
      'API Layer: FastAPI with async endpoints for high throughput',
      'Database: PostgreSQL with optimized indexes and partitioning',
      'Caching: Redis for real-time data and session management',
      'Processing: Background workers with Celery for ETL tasks',
      'Monitoring: Prometheus and Grafana for system metrics',
    ],
    techStack: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'Pandas', 'Celery', 'Docker'],
    performance: [
      'Handles 10M+ transactions daily',
      'API response time < 50ms (p95)',
      'Dashboard updates in real-time',
      '99.9% uptime achieved',
      'Reduced reporting time by 80%',
    ],
    github: 'https://github.com/hariprasadta/ecommerce-analytics',
    liveUrl: 'https://analytics-demo.hariprasad.dev',
  },
  'api-gateway': {
    id: 'api-gateway',
    title: 'API Gateway Service',
    subtitle: 'High-performance gateway for microservices architecture',
    description: 'A scalable API gateway that handles authentication, rate limiting, and request routing for microservices.',
    problem: 'The microservices architecture needed a centralized entry point that could handle authentication, rate limiting, and request routing while maintaining high performance and reliability.',
    solution: 'Developed a FastAPI-based gateway with JWT authentication, Redis-backed rate limiting, and intelligent request routing. Implemented circuit breaker patterns for resilience.',
    architecture: [
      'Gateway: FastAPI with middleware stack',
      'Auth: JWT tokens with refresh mechanism',
      'Rate Limiting: Redis-based sliding window',
      'Routing: Dynamic service discovery',
      'Monitoring: Structured logging and metrics',
    ],
    techStack: ['Python', 'FastAPI', 'Redis', 'JWT', 'Docker', 'Nginx'],
    performance: [
      '10,000+ requests per second',
      'Sub-10ms routing overhead',
      '99.99% availability',
      'Automatic failover enabled',
    ],
    github: 'https://github.com/hariprasadta/api-gateway',
  },
  'data-pipeline': {
    id: 'data-pipeline',
    title: 'Data Pipeline Automation',
    subtitle: 'Automated ETL system for data warehousing',
    description: 'An end-to-end ETL pipeline system that extracts, transforms, and loads data from multiple sources into a data warehouse.',
    problem: 'Manual data processing was time-consuming and error-prone. The client needed an automated solution to extract data from multiple sources, transform it consistently, and load it into their data warehouse.',
    solution: 'Built a scalable ETL platform using Apache Airflow for orchestration, Pandas for data transformation, and PostgreSQL as the data warehouse. Implemented error handling, retries, and monitoring.',
    architecture: [
      'Orchestration: Apache Airflow with DAGs',
      'Extraction: API connectors and database readers',
      'Transformation: Pandas with custom operators',
      'Loading: Batch inserts with conflict resolution',
      'Monitoring: Airflow UI and custom alerts',
    ],
    techStack: ['Python', 'Pandas', 'Apache Airflow', 'PostgreSQL', 'AWS S3'],
    performance: [
      'Processes 100GB+ data daily',
      '95% reduction in manual work',
      'Zero data loss in 6 months',
      'Pipeline completes in < 2 hours',
    ],
    github: 'https://github.com/hariprasadta/data-pipeline',
  },
  'task-management': {
    id: 'task-management',
    title: 'Task Management API',
    subtitle: 'Collaborative task management backend',
    description: 'A RESTful API for task management with real-time updates and team collaboration features.',
    problem: 'Teams needed a centralized task management system with real-time updates, role-based access control, and integration capabilities.',
    solution: 'Built a comprehensive task management API with WebSocket support for real-time updates, JWT authentication, and a flexible permission system.',
    architecture: [
      'API: FastAPI with REST endpoints',
      'Real-time: WebSocket for live updates',
      'Database: MongoDB for flexible schemas',
      'Auth: JWT with role-based access',
      'Notifications: Email and push notifications',
    ],
    techStack: ['Python', 'FastAPI', 'MongoDB', 'WebSocket', 'Redis'],
    performance: [
      'Supports 1000+ concurrent users',
      'Real-time updates < 100ms',
      'API response time < 30ms',
    ],
    github: 'https://github.com/hariprasadta/task-management',
  },
  'weather-dashboard': {
    id: 'weather-dashboard',
    title: 'Weather Data Dashboard',
    subtitle: 'Multi-source weather aggregation and visualization',
    description: 'A dashboard that aggregates weather data from multiple sources and provides visualizations and historical analysis.',
    problem: 'Users needed a unified view of weather data from multiple sources with historical trends and customizable alerts.',
    solution: 'Created a Flask-based backend that aggregates data from multiple weather APIs, stores it in PostgreSQL, and serves it to an interactive frontend with D3.js visualizations.',
    architecture: [
      'Backend: Flask with scheduled jobs',
      'Data: Multiple API integrations',
      'Storage: PostgreSQL with time-series data',
      'Visualization: D3.js charts and maps',
      'Alerts: Configurable notification system',
    ],
    techStack: ['Python', 'Flask', 'PostgreSQL', 'D3.js', 'API Integration'],
    performance: [
      'Updates every 15 minutes',
      'Historical data for 5 years',
      '99.5% data accuracy',
    ],
    github: 'https://github.com/hariprasadta/weather-dashboard',
  },
  'chat-backend': {
    id: 'chat-backend',
    title: 'Real-time Chat Backend',
    subtitle: 'Scalable messaging system with WebSocket',
    description: 'A scalable chat backend with WebSocket support, message persistence, and group chat functionality.',
    problem: 'The application needed a reliable messaging system that could handle thousands of concurrent connections with message persistence and delivery guarantees.',
    solution: 'Built a WebSocket-based chat system with Redis for pub/sub messaging, PostgreSQL for message storage, and a scalable architecture using FastAPI.',
    architecture: [
      'WebSocket: FastAPI with Socket.io',
      'Messaging: Redis pub/sub for scalability',
      'Storage: PostgreSQL for persistence',
      'Groups: Room-based architecture',
      'Delivery: Acknowledgment system',
    ],
    techStack: ['Python', 'FastAPI', 'WebSocket', 'Redis', 'PostgreSQL'],
    performance: [
      '10,000+ concurrent connections',
      'Message delivery < 50ms',
      '99.9% message persistence',
    ],
    github: 'https://github.com/hariprasadta/chat-backend',
  },
};

export function CaseStudyPage() {
  const { projectId } = useParams<{ projectId: string }>();
  const headerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const caseStudy = projectId ? caseStudies[projectId] : null;

  useEffect(() => {
    if (!caseStudy) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power2.out',
        }
      );

      const sections = contentRef.current?.querySelectorAll('.content-section');
      if (sections && sections.length > 0) {
        gsap.fromTo(
          sections,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: contentRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, [caseStudy]);

  if (!caseStudy) {
    return (
      <main className="relative min-h-screen bg-dark-bg pt-24 lg:pt-32">
        <div className="section-container">
          <div className="section-inner text-center py-20">
            <h1 className="heading-lg text-white mb-4">Project Not Found</h1>
            <p className="text-text-secondary mb-8">The case study you&apos;re looking for doesn&apos;t exist.</p>
            <Link to="/projects">
              <Button>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Projects
              </Button>
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen bg-dark-bg pt-24 lg:pt-32">
      <div className="section-container">
        <div className="section-inner">
          {/* Back link */}
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-text-secondary hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Projects
          </Link>

          {/* Header */}
          <div ref={headerRef} className="mb-12 opacity-0">
            <span className="text-micro text-electric-blue mb-4 block">CASE STUDY</span>
            <h1 className="heading-lg text-white mb-4">{caseStudy.title}</h1>
            <p className="text-xl text-text-secondary mb-6">{caseStudy.subtitle}</p>
            <p className="text-text-secondary max-w-2xl">{caseStudy.description}</p>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-4 mb-12">
            <a href={caseStudy.github} target="_blank" rel="noopener noreferrer">
              <Button>
                <Github className="w-4 h-4 mr-2" />
                View Code
              </Button>
            </a>
            {caseStudy.liveUrl && (
              <a href={caseStudy.liveUrl} target="_blank" rel="noopener noreferrer">
                <Button variant="outline">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Live Demo
                </Button>
              </a>
            )}
          </div>

          {/* Content */}
          <div ref={contentRef} className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main content */}
            <div className="lg:col-span-2 space-y-12">
              {/* Problem */}
              <section className="content-section opacity-0">
                <h2 className="heading-md text-white mb-4">Problem</h2>
                <p className="text-text-secondary leading-relaxed">{caseStudy.problem}</p>
              </section>

              {/* Solution */}
              <section className="content-section opacity-0">
                <h2 className="heading-md text-white mb-4">Solution</h2>
                <p className="text-text-secondary leading-relaxed">{caseStudy.solution}</p>
              </section>

              {/* Architecture */}
              <section className="content-section opacity-0">
                <h2 className="heading-md text-white mb-4">Architecture</h2>
                <div className="border border-white/20 p-6">
                  <ul className="space-y-3">
                    {caseStudy.architecture.map((item, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <ChevronRight className="w-5 h-5 text-electric-blue flex-shrink-0 mt-0.5" />
                        <span className="text-text-secondary text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* Performance Impact */}
              <section className="content-section opacity-0">
                <h2 className="heading-md text-white mb-4">Performance Impact</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {caseStudy.performance.map((metric, index) => (
                    <div
                      key={index}
                      className="border border-white/20 p-4 flex items-center gap-3"
                    >
                      <div className="w-2 h-2 bg-electric-blue rounded-full" />
                      <span className="text-sm">{metric}</span>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Tech Stack */}
              <section className="content-section opacity-0">
                <h3 className="text-micro text-text-secondary mb-4">TECH STACK</h3>
                <div className="flex flex-wrap gap-2">
                  {caseStudy.techStack.map((tech, index) => (
                    <Badge key={index} variant="secondary">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </section>

              {/* Architecture Diagram Placeholder */}
              <section className="content-section opacity-0">
                <h3 className="text-micro text-text-secondary mb-4">SYSTEM DIAGRAM</h3>
                <div className="border border-white/20 p-6 aspect-square flex items-center justify-center bg-dark-secondary">
                  <div className="text-center">
                    <div className="w-24 h-24 border border-electric-blue/30 rotate-45 mx-auto mb-4 animate-pulse-glow" />
                    <p className="text-xs text-text-secondary">Architecture visualization</p>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
