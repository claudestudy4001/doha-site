import { useTranslation } from 'react-i18next'
import type { TechCategory as TechCategoryType, TechItem } from '@/domains/tech-stack/types/techStack.types'
import { TechBadge } from './TechBadge'

interface TechCategoryProps {
  category: TechCategoryType
  items: TechItem[]
}

const CATEGORY_LABELS: Record<TechCategoryType, string> = {
  core: 'techStack.categories.core',
  state: 'techStack.categories.state',
  routing: 'techStack.categories.routing',
  i18n: 'techStack.categories.i18n',
}

export const TechCategory = ({
  category,
  items,
}: TechCategoryProps) => {
  const { t } = useTranslation();

  return (
    <div className="mb-8 pb-6 border-b border-border/40 last:border-b-0 last:mb-0 last:pb-0">
      <h3 className="text-xs font-semibold text-primary-600/70 dark:text-primary-400/70 uppercase tracking-widest mb-4">
        {t(CATEGORY_LABELS[category])}
      </h3>
      <div className="flex flex-wrap gap-3">
        {items.map((item) => (
          <TechBadge key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
};
