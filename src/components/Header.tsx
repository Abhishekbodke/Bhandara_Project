import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Link, useLocation } from 'react-router-dom';
import { Home, Plus, List, Globe } from 'lucide-react';

const Header = () => {
  const { language, setLanguage, t } = useLanguage();
  const location = useLocation();

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'mr' : 'en');
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="h-10 w-10 rounded-full gradient-saffron flex items-center justify-center">
            <span className="text-xl">🙏</span>
          </div>
          <div>
            <h1 className="text-lg font-semibold text-foreground leading-tight">
              {t('appName')}
            </h1>
            <p className="text-xs text-muted-foreground hidden sm:block">
              {t('tagline')}
            </p>
          </div>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2">
          <Link to="/">
            <Button
              variant={isActive('/') ? 'default' : 'ghost'}
              size="sm"
              className="gap-1"
            >
              <Home className="h-4 w-4" />
              <span className="hidden sm:inline">{t('home')}</span>
            </Button>
          </Link>
          <Link to="/add">
            <Button
              variant={isActive('/add') ? 'default' : 'ghost'}
              size="sm"
              className="gap-1"
            >
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">{t('addBhandaara')}</span>
            </Button>
          </Link>
          <Link to="/list">
            <Button
              variant={isActive('/list') ? 'default' : 'ghost'}
              size="sm"
              className="gap-1"
            >
              <List className="h-4 w-4" />
              <span className="hidden sm:inline">{t('viewAll')}</span>
            </Button>
          </Link>
          <Button
            variant="outline"
            size="sm"
            onClick={toggleLanguage}
            className="ml-2 gap-1"
          >
            <Globe className="h-4 w-4" />
            <span className="font-medium">{language === 'en' ? 'मराठी' : 'English'}</span>
          </Button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
