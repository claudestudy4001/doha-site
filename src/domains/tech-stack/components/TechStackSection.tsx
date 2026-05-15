import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { ScrollReveal } from '@/shared/ui/ScrollReveal'
import { useProfileStore } from '@/domains/profile/store/profileStore'
import { TECH_STACK_DATA } from '@/domains/tech-stack/data/techStackData'
import type { TechCategory as TechCategoryType } from '@/domains/tech-stack/types/techStack.types'
import { TechCategory } from './TechCategory'

const CATEGORIES: TechCategoryType[] = ['core', 'state', 'routing', 'i18n']

export const TechStackSection = ({ id }: { id: string }) => {
  const { t } = useTranslation();
  const { setActiveSection } = useProfileStore();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActiveSection('skills');
        }
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById(id);
    if (element) observer.observe(element);

    return () => {
      if (element) observer.unobserve(element);
    };
  }, [id, setActiveSection]);

  return (
    <section
      id={id}
      className="py-20 px-4 bg-surface dark:bg-[#1E1510] transition-colors duration-300 border-t border-border"
    >
      <div className="max-w-2xl mx-auto">
        <ScrollReveal>
          <div className="rounded-2xl bg-surface dark:bg-[#2A1F18] border border-border p-8">
            <h2 className="text-4xl md:text-5xl font-bold text-textPrimary dark:text-amber-50 mb-12 text-center">
              {t('techStack.sectionTitle')}
            </h2>

            <div>
              {CATEGORIES.map((category) => (
                <TechCategory
                  key={category}
                  category={category}
                  items={TECH_STACK_DATA.filter((item) => item.category === category)}
                />
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
