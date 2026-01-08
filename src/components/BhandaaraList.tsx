import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import BhandaaraCard from './BhandaaraCard';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Search, Loader2, Calendar } from 'lucide-react';
import { addDays, format } from 'date-fns';

const BhandaaraList = () => {
  const { t } = useLanguage();
  const [searchCity, setSearchCity] = useState('');
  const [dateFilter, setDateFilter] = useState('all');

  const { data: bhandaaras, isLoading, error } = useQuery({
    queryKey: ['bhandaaras'],
    queryFn: async () => {
      const today = format(new Date(), 'yyyy-MM-dd');
      const { data, error } = await supabase
        .from('bhandaaras')
        .select('*')
        .gte('event_date', today)
        .order('event_date', { ascending: true });
      
      if (error) throw error;
      return data;
    },
  });

  const filteredBhandaaras = bhandaaras?.filter(bhandaara => {
    // City filter
    if (searchCity && !bhandaara.city.toLowerCase().includes(searchCity.toLowerCase())) {
      return false;
    }
    
    // Date filter
    const eventDate = new Date(bhandaara.event_date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (dateFilter === 'today') {
      const todayStr = format(today, 'yyyy-MM-dd');
      if (bhandaara.event_date !== todayStr) return false;
    } else if (dateFilter === 'week') {
      const weekEnd = addDays(today, 7);
      if (eventDate > weekEnd) return false;
    }
    
    return true;
  });

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
        <p className="mt-4 text-muted-foreground">Loading Bhandaaras...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-20">
        <p className="text-destructive">Error loading Bhandaaras</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder={t('searchByCity')}
            value={searchCity}
            onChange={(e) => setSearchCity(e.target.value)}
            className="pl-10 input-devotional"
          />
        </div>
        <Select value={dateFilter} onValueChange={setDateFilter}>
          <SelectTrigger className="w-full sm:w-48 input-devotional">
            <Calendar className="h-4 w-4 mr-2" />
            <SelectValue placeholder={t('filterByDate')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t('allDates')}</SelectItem>
            <SelectItem value="today">{t('today')}</SelectItem>
            <SelectItem value="week">{t('thisWeek')}</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Results */}
      {filteredBhandaaras && filteredBhandaaras.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredBhandaaras.map((bhandaara) => (
            <BhandaaraCard key={bhandaara.id} bhandaara={bhandaara} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">🙏</div>
          <h3 className="text-xl font-semibold text-foreground mb-2">
            {t('noBhandaaras')}
          </h3>
          <p className="text-muted-foreground mb-6">{t('addFirst')}</p>
          <Button className="btn-saffron" onClick={() => window.location.href = '/add'}>
            {t('addNew')}
          </Button>
        </div>
      )}
    </div>
  );
};

export default BhandaaraList;
