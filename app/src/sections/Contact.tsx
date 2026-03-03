import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Github, Linkedin, Send, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

const contactLinks = [
  { icon: Mail, label: 'Email', href: 'mailto:hello@hariprasad.dev', value: 'hello@hariprasad.dev' },
  { icon: Github, label: 'GitHub', href: 'https://github.com/hariprasadta', value: 'github.com/hariprasadta' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com/in/hariprasadta', value: 'linkedin.com/in/hariprasadta' },
];

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Headline animation
      gsap.fromTo(
        headlineRef.current,
        { opacity: 0, y: 20 },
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

      // Content animation
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, x: '6vw' },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative w-full py-20 lg:py-32 bg-dark-bg z-20"
    >
      <div className="section-container">
        <div className="section-inner">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Left - Headline */}
            <div ref={headlineRef} className="opacity-0">
              <h2 className="heading-lg text-white mb-6">
                LET&apos;S BUILD<br />
                <span className="text-electric-blue">SOMETHING SCALABLE.</span>
              </h2>
              <p className="text-text-secondary max-w-md mb-10">
                If you have a project in mind, send a message. I typically reply within 1–2 business days.
              </p>

              {/* Contact Links */}
              <div className="space-y-4">
                {contactLinks.map((link, index) => (
                  <a
                    key={index}
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="flex items-center gap-4 group"
                  >
                    <div className="p-3 border border-white/20 group-hover:border-electric-blue transition-colors">
                      <link.icon className="w-5 h-5 text-text-secondary group-hover:text-electric-blue transition-colors" />
                    </div>
                    <div>
                      <p className="text-micro text-text-secondary">{link.label}</p>
                      <p className="text-sm font-medium group-hover:text-electric-blue transition-colors">
                        {link.value}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Right - Form */}
            <div ref={contentRef} className="opacity-0">
              {isSubmitted ? (
                <div className="border border-electric-blue/50 p-8 text-center">
                  <div className="w-16 h-16 border border-electric-blue rounded-full flex items-center justify-center mx-auto mb-6">
                    <Send className="w-6 h-6 text-electric-blue" />
                  </div>
                  <h3 className="font-heading font-bold text-xl mb-2">Message Sent!</h3>
                  <p className="text-text-secondary text-sm">
                    Thank you for reaching out. I&apos;ll get back to you soon.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="mt-6 text-electric-blue text-sm hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="text-micro text-text-secondary block mb-2">
                      NAME
                    </label>
                    <input
                      type="text"
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="w-full bg-transparent border border-white/20 px-4 py-3 text-white placeholder:text-text-secondary/50 focus:border-electric-blue focus:outline-none transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="text-micro text-text-secondary block mb-2">
                      EMAIL
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="w-full bg-transparent border border-white/20 px-4 py-3 text-white placeholder:text-text-secondary/50 focus:border-electric-blue focus:outline-none transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="text-micro text-text-secondary block mb-2">
                      MESSAGE
                    </label>
                    <textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                      rows={5}
                      className="w-full bg-transparent border border-white/20 px-4 py-3 text-white placeholder:text-text-secondary/50 focus:border-electric-blue focus:outline-none transition-colors resize-none"
                      placeholder="Tell me about your project..."
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      'Sending...'
                    ) : (
                      <>
                        Send Message
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
