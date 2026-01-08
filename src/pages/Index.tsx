import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight, Plus, Search } from 'lucide-react';
import BhandaaraList from '@/components/BhandaaraList';

const Index = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-hero py-16 sm:py-24">
        <div className="container text-center">
          <div className="animate-float mb-6">
            <span className="text-7xl sm:text-8xl">🙏</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            <span className="text-gradient-saffron">{t('heroTitle')}</span>
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            {t('heroSubtitle')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/list">
              <Button size="lg" className="btn-saffron gap-2 w-full sm:w-auto">
                <Search className="h-5 w-5" />
                {t('findNearby')}
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Link to="/add">
              <Button size="lg" variant="outline" className="gap-2 w-full sm:w-auto border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                <Plus className="h-5 w-5" />
                {t('addNew')}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Upcoming Bhandaaras */}
      <section className="container py-12 sm:py-16">
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-8 text-center">
          {t('upcomingBhandaaras')}
        </h2>
        <BhandaaraList />
      </section>
    </div>
  );
};

export default Index;
