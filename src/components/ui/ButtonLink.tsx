import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { trackCta } from '../../lib/analytics';

type Variant = 'primary' | 'brand' | 'secondary' | 'ghost-light' | 'arrow';

interface ButtonLinkProps {
  to: string;
  children: ReactNode;
  variant?: Variant;
  /** Analytics location label, e.g. "home-hero". */
  track?: string;
  className?: string;
  arrow?: boolean;
}

const variantClass: Record<Variant, string> = {
  primary: 'btn-primary',
  brand: 'btn-brand',
  secondary: 'btn-secondary',
  'ghost-light': 'btn-ghost-light',
  arrow: 'link-arrow',
};

/** Link styled as a button. External URLs (http, mailto, tel) render an <a>. */
export default function ButtonLink({ to, children, variant = 'primary', track, className = '', arrow }: ButtonLinkProps) {
  const cls = `${variantClass[variant]} ${className}`.trim();
  const showArrow = arrow ?? variant === 'arrow';
  const onClick = track ? () => trackCta(typeof children === 'string' ? children : to, track) : undefined;
  const content = (
    <>
      {children}
      {showArrow && <ArrowRight aria-hidden="true" className="h-4 w-4" />}
    </>
  );

  if (/^(https?:|mailto:|tel:)/.test(to)) {
    const external = to.startsWith('http');
    return (
      <a href={to} className={cls} onClick={onClick} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {content}
      </a>
    );
  }
  return (
    <Link to={to} className={cls} onClick={onClick}>
      {content}
    </Link>
  );
}
