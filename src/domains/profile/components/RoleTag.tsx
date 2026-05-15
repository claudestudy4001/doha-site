import { useTranslation } from 'react-i18next'
import { useProfileQuery } from '@/domains/profile/queries/useProfileQuery'

export const RoleTag = () => {
  const { i18n } = useTranslation();
  const { data: profile } = useProfileQuery();

  if (!profile) return null;

  const role = i18n.language === 'en' ? profile.roleEn : profile.role;

  return (
    <div className="flex justify-center mb-0">
      <div className="inline-block px-5 py-2 rounded-lg bg-secondary-400/15 border border-secondary-400/30">
        <span className="text-sm font-semibold text-secondary-500">{role}</span>
      </div>
    </div>
  );
};
