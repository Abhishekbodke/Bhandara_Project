import { useLanguage } from '@/contexts/LanguageContext';
import BhandaaraList from '@/components/BhandaaraList';

const BhandaaraListPage = () => {
  const { t } = useLanguage();

  return (
    <div className="container py-8 sm:py-12">
      <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-8 text-center">
        {t('upcomingBhandaaras')}
      </h1>
      <BhandaaraList />
    </div>
  );
};

export default BhandaaraListPage;
