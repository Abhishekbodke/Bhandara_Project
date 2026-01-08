import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { format, isToday, isTomorrow } from 'date-fns';
import { ArrowLeft, Calendar, Clock, MapPin, Utensils, Phone, User, ExternalLink, Loader2 } from 'lucide-react';

const BhandaaraDetail = () => {
  const { t } = useLanguage();
  const { id } = useParams();

  const { data: bhandaara, isLoading, error } = useQuery({
    queryKey: ['bhandaara', id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('bhandaaras')
        .select('*')
        .eq('id', id)
        .single();
      
      if (error) throw error;
      return data;
    },
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="container py-12">
        <div className="flex flex-col items-center justify-center py-20">
          <Loader2 className="h-10 w-10 animate-spin text-primary" />
          <p className="mt-4 text-muted-foreground">Loading details...</p>
        </div>
      </div>
    );
  }

  if (error || !bhandaara) {
    return (
      <div className="container py-12">
        <div className="text-center py-20">
          <p className="text-destructive mb-4">Bhandaara not found</p>
          <Link to="/list">
            <Button variant="outline">{t('backToList')}</Button>
          </Link>
        </div>
      </div>
    );
  }

  const eventDate = new Date(bhandaara.event_date);
  const formattedDate = format(eventDate, 'EEEE, dd MMMM yyyy');
  const formattedTime = bhandaara.event_time.slice(0, 5);
  
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${bhandaara.address}, ${bhandaara.city}`
  )}`;

  const getDateBadge = () => {
    if (isToday(eventDate)) {
      return <Badge className="bg-accent text-accent-foreground text-sm">{t('today')}</Badge>;
    }
    if (isTomorrow(eventDate)) {
      return <Badge variant="secondary" className="text-sm">Tomorrow</Badge>;
    }
    return null;
  };

  return (
    <div className="container py-8 sm:py-12 max-w-3xl">
      <Link to="/list">
        <Button variant="ghost" className="mb-6 gap-2">
          <ArrowLeft className="h-4 w-4" />
          {t('backToList')}
        </Button>
      </Link>

      <Card className="card-devotional">
        <CardHeader className="pb-4">
          <div className="flex items-start justify-between gap-4">
            <CardTitle className="text-2xl sm:text-3xl font-bold text-gradient-saffron">
              {bhandaara.name}
            </CardTitle>
            {getDateBadge()}
          </div>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {/* Organizer */}
          <div className="flex items-center gap-3 p-4 bg-secondary/50 rounded-lg">
            <div className="h-12 w-12 rounded-full gradient-saffron flex items-center justify-center">
              <User className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">{t('organizedBy')}</p>
              <p className="font-semibold text-foreground">{bhandaara.organizer_name}</p>
            </div>
          </div>

          {/* Date & Time */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex items-center gap-3 p-4 border border-border rounded-lg">
              <Calendar className="h-6 w-6 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">{t('date')}</p>
                <p className="font-medium text-foreground">{formattedDate}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 border border-border rounded-lg">
              <Clock className="h-6 w-6 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">{t('time')}</p>
                <p className="font-medium text-foreground">{formattedTime}</p>
              </div>
            </div>
          </div>

          {/* Location */}
          <div className="p-4 border border-border rounded-lg">
            <div className="flex items-start gap-3">
              <MapPin className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">{t('location')}</p>
                <p className="font-medium text-foreground">{bhandaara.address}</p>
                <p className="text-muted-foreground">{bhandaara.city}</p>
              </div>
            </div>
          </div>

          {/* Food Details */}
          <div className="p-4 border border-border rounded-lg">
            <div className="flex items-start gap-3">
              <Utensils className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-muted-foreground">{t('foodDetails')}</p>
                <p className="font-medium text-foreground">{bhandaara.food_details}</p>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div className="p-4 border border-border rounded-lg">
            <div className="flex items-center gap-3">
              <Phone className="h-6 w-6 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">{t('contactNumber')}</p>
                <p className="font-medium text-foreground">{bhandaara.contact_number}</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="flex-1">
              <Button className="w-full btn-saffron gap-2 h-12">
                <MapPin className="h-5 w-5" />
                {t('getDirections')}
                <ExternalLink className="h-4 w-4" />
              </Button>
            </a>
            <a href={`tel:${bhandaara.contact_number}`} className="flex-1">
              <Button variant="outline" className="w-full gap-2 h-12 border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                <Phone className="h-5 w-5" />
                {t('callOrganizer')}
              </Button>
            </a>
          </div>

          {/* Google Maps Embed */}
          <div className="mt-6 rounded-lg overflow-hidden border border-border">
            <iframe
              title="Location Map"
              width="100%"
              height="300"
              style={{ border: 0 }}
              loading="lazy"
              src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${encodeURIComponent(
                `${bhandaara.address}, ${bhandaara.city}`
              )}`}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default BhandaaraDetail;
