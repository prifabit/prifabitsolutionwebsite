import type { ReactNode } from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: 'dark' | 'light';
  className?: string;
  as?: 'h2' | 'h3';
}

export default function SectionHeading({ eyebrow, title, intro, tone = 'dark', className = '', as: Tag = 'h2' }: SectionHeadingProps) {
  const light = tone === 'light';
  return (
    <div className={`max-w-3xl ${className}`}>
      {eyebrow && <p className={light ? 'eyebrow-light' : 'eyebrow'}>{eyebrow}</p>}
      <Tag className={`mt-4 font-display text-display-md text-balance ${light ? 'text-white' : 'text-ink-900'}`}>{title}</Tag>
      {intro && <div className={`mt-5 text-lg leading-relaxed ${light ? 'text-ink-300' : 'text-ink-600'}`}>{intro}</div>}
    </div>
  );
}
