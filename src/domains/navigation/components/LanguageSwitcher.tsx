import { useTranslation } from 'react-i18next'

export const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'ko' ? 'en' : 'ko';
    i18n.changeLanguage(newLang);
  };

  return (
    <button
      onClick={toggleLanguage}
      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary-400/10 border border-primary-400/30 text-primary-400 hover:bg-primary-400/20 transition-colors duration-200 text-sm font-medium"
    >
      <span>{i18n.language === 'ko' ? '🇰🇷' : '🇬🇧'}</span>
      <span className="hidden sm:inline">
        {i18n.language === 'ko' ? 'EN' : '한글'}
      </span>
    </button>
  );
};
