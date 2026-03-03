import { Link } from 'react-router-dom';

interface LogoProps {
  className?: string;
  showLabel?: boolean;
}

export function Logo({ className = '', showLabel = false }: LogoProps) {
  return (
    <Link to="/" className={`flex items-center gap-2 ${className}`}>
      <div className="relative">
        <span className="font-heading font-bold text-xl tracking-tight">
          HTA
        </span>
        <div className="absolute -bottom-1 left-0 w-full h-[2px] bg-electric-blue" />
      </div>
      {showLabel && (
        <span className="text-micro text-text-secondary hidden sm:block">
          Hariprasad TA
        </span>
      )}
    </Link>
  );
}
