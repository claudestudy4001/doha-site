import { Badge } from '@/shared/ui/Badge'
import type { TechItem } from '@/domains/tech-stack/types/techStack.types'

interface TechBadgeProps {
  item: TechItem
}

export const TechBadge = ({ item }: TechBadgeProps) => {
  return <Badge label={item.label} color={item.color} icon={item.icon} />;
};
