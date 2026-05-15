import { useProfileStore } from '@/domains/profile/store/profileStore'
import { useTheme } from '@/shared/hooks/useTheme'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { LanguageSwitcher } from './LanguageSwitcher'

export const Navbar = () => {
  const { t } = useTranslation();
  const { colorMode, toggleColorMode } = useTheme();
  const { activeSection } = useProfileStore();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: t('nav.home'), href: '#hero', id: 'hero' },
    { label: t('nav.skills'), href: '#skills', id: 'skills' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'backdrop-blur-md bg-amber-50/80 dark:bg-[#1E1510]/80 border-b border-border'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="text-2xl font-bold text-primary-400">도하사이트</div>

        <div className="flex items-center gap-6">
          <div className="hidden md:flex gap-8">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className={`text-sm font-medium transition-colors duration-200 ${
                  activeSection === link.id
                    ? 'text-primary-400'
                    : 'text-textSecondary dark:text-slate-400 hover:text-textPrimary dark:hover:text-slate-200'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleColorMode}
              className="p-2 rounded-lg bg-primary-300/20 border border-primary-400/30 text-primary-400 hover:bg-primary-300/30 transition-colors duration-200"
              aria-label="Toggle theme"
            >
              {colorMode === 'dark' ? '☀️' : '🌙'}
            </button>
            <LanguageSwitcher />
          </div>
        </div>
      </div>
    </nav>
  );
};
