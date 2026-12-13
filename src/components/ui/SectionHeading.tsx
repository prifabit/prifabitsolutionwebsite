import type { ReactNode } from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: 'dark' | 'light';
  className?: string;
  as?: 'h2' | 'h3';
  align?: 'left' | 'center';
  /** Larger title for the main homepage sections. */
  size?: 'md' | 'lg';
}

export default function SectionHeading({ eyebrow, title, intro, tone = 'dark', className = '', as: Tag = 'h2', align = 'left', size = 'md' }: SectionHeadingProps) {
  const light = tone === 'light';
  const center = align === 'center';
  return (
    <div className={`max-w-3xl ${center ? 'mx-auto text-center' : ''} ${className}`}>
      {eyebrow && (
        <p className={`inline-flex items-center gap-2.5 ${light ? 'eyebrow-light' : 'eyebrow'}`}>
          <span aria-hidden="true" className={`h-0.5 w-6 rounded-full ${light ? 'bg-leaf-300' : 'bg-leaf-500'}`} />
          {eyebrow}
        </p>
      )}
      <Tag className={`mt-4 font-display ${size === 'lg' ? 'text-display-lg' : 'text-display-md'} text-balance ${light ? 'text-white' : 'text-ink-900'}`}>{title}</Tag>
      {intro && <div className={`mt-5 text-lg leading-relaxed ${center ? 'mx-auto max-w-2xl' : ''} ${light ? 'text-ink-300' : 'text-ink-600'}`}>{intro}</div>}
    </div>
  );
}
