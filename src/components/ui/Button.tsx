import { ReactNode, ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  className?: string;
}

const baseStyles =
  'inline-flex items-center justify-center gap-2 font-body font-semibold tracking-[0.03em] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-deep-red focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

const variants = {
  primary: 'bg-deep-red text-white hover:bg-red-800 active:bg-red-900 shadow-md hover:shadow-lg hover:-translate-y-0.5',
  secondary: 'border-2 border-deep-red text-deep-red hover:bg-deep-red hover:text-white active:bg-red-800',
  ghost: 'text-gray-700 hover:text-deep-red hover:bg-gray-100',
};

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-[15px]',
  lg: 'px-8 py-4 text-base',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  className = '',
  ...props
}: ButtonProps) {
  const styles = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return (
      <a href={href} className={styles}>
        {children}
      </a>
    );
  }

  return (
    <button className={styles} {...props}>
      {children}
    </button>
  );
}
