import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, MapPin, Utensils } from 'lucide-react';
import { Link } from 'react-router-dom';
import { format, isToday, isTomorrow } from 'date-fns';

interface Bhandaara {
  id: string;
  name: string;
  organizer_name: string;
  event_date: string;
  event_time: string;
  address: string;
  city: string;
  food_details: string;
  contact_number: string;
}

interface BhandaaraCardProps {
  bhandaara: Bhandaara;
}

const BhandaaraCard = ({ bhandaara }: BhandaaraCardProps) => {
  const { t } = useLanguage();
  
  const eventDate = new Date(bhandaara.event_date);
  const formattedDate = format(eventDate, 'dd MMM yyyy');
  const formattedTime = bhandaara.event_time.slice(0, 5);

  const getDateBadge = () => {
    if (isToday(eventDate)) {
      return <Badge className="bg-accent text-accent-foreground">{t('today')}</Badge>;
    }
    if (isTomorrow(eventDate)) {
      return <Badge variant="secondary">Tomorrow</Badge>;
    }
    return null;
  };

  return (
    <Card className="card-devotional overflow-hidden hover:shadow-lg transition-all duration-300 group">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
            {bhandaara.name}
          </CardTitle>
          {getDateBadge()}
        </div>
        <p className="text-sm text-muted-foreground">
          {t('organizedBy')}: {bhandaara.organizer_name}
        </p>
      </CardHeader>
      
      <CardContent className="space-y-3 pb-4">
        <div className="flex items-center gap-2 text-sm">
          <Calendar className="h-4 w-4 text-primary flex-shrink-0" />
          <span>{formattedDate}</span>
          <Clock className="h-4 w-4 text-primary ml-2 flex-shrink-0" />
          <span>{formattedTime}</span>
        </div>
        
        <div className="flex items-start gap-2 text-sm">
          <MapPin className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
          <span className="line-clamp-2">{bhandaara.address}, {bhandaara.city}</span>
        </div>
        
        <div className="flex items-start gap-2 text-sm">
          <Utensils className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
          <span className="line-clamp-2">{bhandaara.food_details}</span>
        </div>
      </CardContent>
      
      <CardFooter className="pt-0">
        <Link to={`/bhandaara/${bhandaara.id}`} className="w-full">
          <Button className="w-full btn-saffron">
            {t('viewDetails')}
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
};

export default BhandaaraCard;
