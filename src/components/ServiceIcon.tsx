import {
  Briefcase,
  Clapperboard,
  Film,
  Globe,
  Instagram,
  Search,
  Smartphone,
  Youtube,
} from 'lucide-react';
import type { ServiceIconName } from '../data/services';

interface ServiceIconProps {
  name: ServiceIconName;
  className?: string;
}

export function ServiceIcon({ name, className = 'w-5 h-5' }: ServiceIconProps) {
  switch (name) {
    case 'film':
      return <Film className={className} />;
    case 'clapperboard':
      return <Clapperboard className={className} />;
    case 'youtube':
      return <Youtube className={className} />;
    case 'search':
      return <Search className={className} />;
    case 'instagram':
      return <Instagram className={className} />;
    case 'globe':
      return <Globe className={className} />;
    case 'smartphone':
      return <Smartphone className={className} />;
    case 'briefcase':
      return <Briefcase className={className} />;
  }
}
