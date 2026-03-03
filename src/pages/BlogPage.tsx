import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

gsap.registerPlugin(ScrollTrigger);

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
  slug: string;
}

const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Building Scalable APIs with FastAPI: Best Practices',
    excerpt: 'Learn how to structure your FastAPI applications for scalability, including project organization, dependency injection, and performance optimization techniques.',
    date: '2024-03-15',
    readTime: '8 min read',
    tags: ['FastAPI', 'Python', 'Backend'],
    slug: 'scalable-fastapi-best-practices',
  },
  {
    id: '2',
    title: 'Data Pipeline Design Patterns for Python Developers',
    excerpt: 'Explore common design patterns for building robust ETL pipelines, including error handling, retries, and monitoring strategies.',
    date: '2024-02-28',
    readTime: '12 min read',
    tags: ['Data Engineering', 'Python', 'ETL'],
    slug: 'data-pipeline-design-patterns',
  },
  {
    id: '3',
    title: 'PostgreSQL Performance Optimization: A Practical Guide',
    excerpt: 'Practical tips for optimizing PostgreSQL queries, including indexing strategies, query planning, and configuration tuning.',
    date: '2024-02-10',
    readTime: '10 min read',
    tags: ['PostgreSQL', 'Database', 'Performance'],
    slug: 'postgresql-performance-optimization',
  },
  {
    id: '4',
    title: 'Authentication in Modern Web Applications',
    excerpt: 'A comprehensive guide to implementing secure authentication using JWT, OAuth, and session-based approaches in Python backends.',
    date: '2024-01-22',
    readTime: '15 min read',
    tags: ['Security', 'Authentication', 'Python'],
    slug: 'modern-authentication-guide',
  },
  {
    id: '5',
    title: 'Async Python: When and How to Use It',
    excerpt: 'Understanding asyncio in Python, when to use async/await, and how to avoid common pitfalls in asynchronous programming.',
    date: '2024-01-08',
    readTime: '9 min read',
    tags: ['Python', 'Async', 'Performance'],
    slug: 'async-python-guide',
  },
  {
    id: '6',
    title: 'Building Real-time Applications with WebSockets',
    excerpt: 'Learn how to implement WebSocket communication in Python applications for real-time features like chat and notifications.',
    date: '2023-12-15',
    readTime: '11 min read',
    tags: ['WebSocket', 'Python', 'Real-time'],
    slug: 'websocket-real-time-apps',
  },
];

export function BlogPage() {
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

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

      const cards = gridRef.current?.querySelectorAll('.blog-card');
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
  }, []);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <main className="relative min-h-screen bg-dark-bg pt-24 lg:pt-32">
      <div className="section-container">
        <div className="section-inner">
          {/* Header */}
          <div ref={headerRef} className="mb-12 opacity-0">
            <h1 className="heading-lg text-white mb-4">BLOG</h1>
            <p className="text-text-secondary max-w-xl">
              Thoughts on backend development, data engineering, and building scalable systems.
            </p>
          </div>

          {/* Blog Grid */}
          <div
            ref={gridRef}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {blogPosts.map((post) => (
              <article
                key={post.id}
                className="blog-card group border border-white/20 p-6 lg:p-8 transition-all duration-200 hover:border-electric-blue/50 hover:-translate-y-1 opacity-0"
              >
                {/* Meta */}
                <div className="flex items-center gap-4 mb-4 text-xs text-text-secondary">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {formatDate(post.date)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {post.readTime}
                  </span>
                </div>

                {/* Title */}
                <h2 className="font-heading font-bold text-xl mb-3 group-hover:text-electric-blue transition-colors">
                  {post.title}
                </h2>

                {/* Excerpt */}
                <p className="text-text-secondary text-sm leading-relaxed mb-6">
                  {post.excerpt}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {post.tags.map((tag, index) => (
                    <Badge key={index} variant="outline">
                      {tag}
                    </Badge>
                  ))}
                </div>

                {/* Read more */}
                <a
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-2 text-sm text-electric-blue hover:underline"
                >
                  Read Article
                  <ArrowRight className="w-4 h-4" />
                </a>
              </article>
            ))}
          </div>

          {/* Newsletter signup */}
          <div className="mt-16 border border-white/20 p-8 lg:p-12">
            <div className="max-w-xl">
              <h3 className="heading-md text-white mb-4">Subscribe to Updates</h3>
              <p className="text-text-secondary mb-6">
                Get notified when I publish new articles about backend development and data engineering.
              </p>
              <form className="flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 bg-transparent border border-white/20 px-4 py-3 text-white placeholder:text-text-secondary/50 focus:border-electric-blue focus:outline-none transition-colors"
                />
                <button
                  type="submit"
                  className="px-6 py-3 border border-electric-blue text-white font-mono text-sm tracking-wider uppercase hover:bg-electric-blue/10 transition-colors"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
