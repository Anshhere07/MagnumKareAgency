import {
  Activity,
  AppWindow,
  Bot,
  Code2,
  Database,
  FileText,
  Globe,
  MousePointerClick,
  Palette,
  Pill,
  Search,
  Share2,
  Sparkles,
  Target,
  UserCheck,
  Users,
  Video,
  Workflow,
  type LucideIcon,
} from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  Activity,
  AppWindow,
  Bot,
  Code2,
  Database,
  FileText,
  Globe,
  MousePointerClick,
  Palette,
  Pill,
  Search,
  Share2,
  Sparkles,
  Target,
  UserCheck,
  Users,
  Video,
  Workflow,
};

export function ServiceIcon({
  name,
  className = 'w-5 h-5',
}: {
  name: string;
  className?: string;
}) {
  const Icon = iconMap[name] ?? Sparkles;
  return <Icon className={className} aria-hidden="true" />;
}
