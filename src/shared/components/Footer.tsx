import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { ScrollReveal } from '@/shared/ui/ScrollReveal'
import { useProfileStore } from '@/domains/profile/store/profileStore'

export const Footer = ({ id }: { id: string }) => {
  const { t } = useTranslation();
  const { setActiveSection } = useProfileStore();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActiveSection('footer');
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
    <footer
      id={id}
      className="py-12 px-4 bg-background dark:bg-[#120D08] border-t border-border transition-colors duration-300"
    >
      <div className="max-w-2xl mx-auto text-center">
        <ScrollReveal>
          <p className="text-base text-textSecondary dark:text-amber-200/60">
            {t('footer.tagline')}
          </p>
        </ScrollReveal>
        <div className="mt-8 text-sm text-textSecondary/70 dark:text-amber-800/60">
          <p>© 2026 Lee Doha. Made with ☀️ and React.</p>
        </div>
      </div>
    </footer>
  );
};
