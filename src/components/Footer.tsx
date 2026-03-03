import { Github, Linkedin, Mail, FileDown } from 'lucide-react';
import { Logo } from './ui/Logo';
import { ThemeToggle } from './ui/ThemeToggle';

const socialLinks = [
  { icon: Github, href: 'https://github.com/hariprasadta', label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com/in/hariprasadta', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:hello@hariprasad.dev', label: 'Email' },
  { icon: FileDown, href: '/resume.pdf', label: 'Resume' },
];

const footerLinks = [
  { label: 'About', href: '/#about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/#contact' },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="section-container py-12 lg:py-16">
        <div className="section-inner">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
            {/* Brand */}
            <div className="lg:col-span-2">
              <Logo showLabel />
              <p className="mt-4 text-text-secondary text-sm max-w-sm">
                Python Developer & Software Engineer building scalable backend systems 
                and data-driven solutions.
              </p>
              <div className="flex items-center gap-3 mt-6">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="p-2 border border-white/20 hover:border-electric-blue transition-colors duration-200"
                    aria-label={link.label}
                  >
                    <link.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-micro mb-4">Quick Links</h4>
              <ul className="space-y-2">
                {footerLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-text-secondary hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-micro mb-4">Get in Touch</h4>
              <div className="space-y-2">
                <a
                  href="mailto:hello@hariprasad.dev"
                  className="block text-sm text-text-secondary hover:text-white transition-colors"
                >
                  hello@hariprasad.dev
                </a>
                <p className="text-sm text-text-secondary">
                  Kerala, India
                </p>
                <div className="flex items-center gap-2 mt-4">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-xs text-text-secondary">Open to Work</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-text-secondary">
              © {new Date().getFullYear()} Hariprasad TA. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <ThemeToggle />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
