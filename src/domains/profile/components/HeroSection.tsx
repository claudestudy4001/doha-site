import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useProfileQuery } from '@/domains/profile/queries/useProfileQuery'
import { useProfileStore } from '@/domains/profile/store/profileStore'
import { AnimatedText } from '@/shared/ui/AnimatedText'
import { AvatarCard } from './AvatarCard'
import { RoleTag } from './RoleTag'
import { BioText } from './BioText'

export const HeroSection = ({ id }: { id: string }) => {
  const { t, i18n } = useTranslation();
  const { data: profile, isLoading } = useProfileQuery();
  const { setActiveSection } = useProfileStore();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActiveSection('hero');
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

  if (isLoading) {
    return (
      <section
        id={id}
        className="h-screen flex items-center justify-center bg-background dark:bg-dark-background"
      >
        <div className="text-center">
          <div className="animate-pulse">
            <div className="h-32 w-32 bg-gray-300 dark:bg-gray-700 rounded-full mx-auto mb-8"></div>
            <div className="h-8 bg-gray-300 dark:bg-gray-700 rounded w-48 mx-auto mb-4"></div>
            <div className="h-6 bg-gray-300 dark:bg-gray-700 rounded w-32 mx-auto"></div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id={id}
      className="min-h-screen flex items-center justify-center px-4 py-24 bg-background dark:bg-[#120D08] transition-colors duration-300"
    >
      <div className="max-w-xl w-full">
        <AnimatedText
          delay={0}
          className="text-center text-primary-400 dark:text-primary-400 font-semibold tracking-wider mb-6"
        >
          {t('hero.greeting')}
        </AnimatedText>

        <AvatarCard />

        <AnimatedText delay={150} className="text-center mb-4">
          <h1 className="text-5xl md:text-7xl font-bold text-textPrimary dark:text-amber-50 tracking-tight">
            {i18n.language === 'en' ? profile?.nameEn : profile?.name}
          </h1>
        </AnimatedText>

        <AnimatedText delay={300} className="mb-6">
          <RoleTag />
        </AnimatedText>

        <AnimatedText delay={450} className="mb-0">
          <BioText />
        </AnimatedText>
      </div>
    </section>
  );
};
