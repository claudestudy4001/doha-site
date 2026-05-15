import { useTranslation } from 'react-i18next'
import { useProfileQuery } from '@/domains/profile/queries/useProfileQuery'

export const BioText = () => {
  const { i18n } = useTranslation();
  const { data: profile } = useProfileQuery();

  if (!profile) return null;

  const bio = i18n.language === 'en' ? profile.bioEn : profile.bio;

  return (
    <p className="text-base text-center text-textSecondary dark:text-amber-200/60 leading-loose">
      {bio}
    </p>
  );
};
