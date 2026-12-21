import { BrainCircuit, Code2, ScanSearch, UsersRound } from 'lucide-react';
import type { PillarId } from '../../data/pillars';

const ICONS = {
  'ai-engineering': BrainCircuit,
  'staff-augmentation': UsersRound,
  'software-engineering': Code2,
  'data-services': ScanSearch,
} as const;

/** The icon used for each service pillar across the site. */
export default function PillarIcon({ pillar, className = 'h-5 w-5' }: { pillar: PillarId; className?: string }) {
  const Icon = ICONS[pillar];
  return <Icon aria-hidden="true" className={className} strokeWidth={1.75} />;
}
