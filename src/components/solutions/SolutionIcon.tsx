import { AppWindow, BarChart3, Building2, GraduationCap, Truck, Users, Workflow, type LucideIcon } from 'lucide-react';

/*
 * One outline icon per solution area. Icons are wayfinding only: they help
 * people scan the overview and recognise the same area on Home and Solutions.
 * Always rendered next to the area's name, so they are aria-hidden.
 */
const ICONS: Record<string, LucideIcon> = {
  'business-automation': Workflow,
  'enterprise-workflow': Building2,
  'digital-platforms': AppWindow,
  'sales-distribution': Truck,
  'hr-operations': Users,
  'data-ai': BarChart3,
  education: GraduationCap,
};

export default function SolutionIcon({ id, className = '' }: { id: string; className?: string }) {
  const Icon = ICONS[id] ?? Workflow;
  return (
    <span className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded border border-line bg-white text-brand-700 ${className}`}>
      <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
    </span>
  );
}
