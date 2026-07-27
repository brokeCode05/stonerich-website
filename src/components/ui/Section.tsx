import { ReactNode } from 'react';

interface SectionProps {
  children: ReactNode;
  className?: string;
  variant?: 'default' | 'dark' | 'light';
  id?: string;
}

const backgrounds = {
  default: 'bg-white',
  dark: 'bg-dark-charcoal text-white',
  light: 'bg-light-gray',
};

export default function Section({ children, className = '', variant = 'default', id }: SectionProps) {
  return (
    <section id={id} className={`section-padding ${backgrounds[variant]} ${className}`}>
      <div className="container-main">{children}</div>
    </section>
  );
}
