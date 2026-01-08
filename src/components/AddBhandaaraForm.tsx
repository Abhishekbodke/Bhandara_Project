import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { useNavigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';

const AddBhandaaraForm = () => {
  const { t } = useLanguage();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    organizer_name: '',
    event_date: '',
    event_time: '',
    address: '',
    city: '',
    food_details: '',
    contact_number: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { error } = await supabase
        .from('bhandaaras')
        .insert([formData]);

      if (error) throw error;

      toast({
        title: t('success'),
        description: t('success'),
      });
      
      navigate('/list');
    } catch (error) {
      console.error('Error adding bhandaara:', error);
      toast({
        title: t('error'),
        description: t('error'),
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <Card className="card-devotional max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl font-semibold text-center text-gradient-saffron">
          {t('addBhandaara')}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">{t('bhandaaraName')} *</Label>
              <Input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="input-devotional"
                placeholder="e.g., Shri Sai Bhandaara"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="organizer_name">{t('organizerName')} *</Label>
              <Input
                id="organizer_name"
                name="organizer_name"
                value={formData.organizer_name}
                onChange={handleChange}
                required
                className="input-devotional"
                placeholder="e.g., Ram Sharma"
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="event_date">{t('date')} *</Label>
              <Input
                id="event_date"
                name="event_date"
                type="date"
                min={today}
                value={formData.event_date}
                onChange={handleChange}
                required
                className="input-devotional"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="event_time">{t('time')} *</Label>
              <Input
                id="event_time"
                name="event_time"
                type="time"
                value={formData.event_time}
                onChange={handleChange}
                required
                className="input-devotional"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="address">{t('address')} *</Label>
            <Input
              id="address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
              className="input-devotional"
              placeholder="e.g., Near Temple, Main Road"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="city">{t('city')} *</Label>
            <Input
              id="city"
              name="city"
              value={formData.city}
              onChange={handleChange}
              required
              className="input-devotional"
              placeholder="e.g., Pune"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="food_details">{t('foodDetails')} *</Label>
            <Textarea
              id="food_details"
              name="food_details"
              value={formData.food_details}
              onChange={handleChange}
              required
              className="input-devotional min-h-[100px]"
              placeholder="e.g., Puri, Sabji, Halwa, Kheer"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="contact_number">{t('contactNumber')} *</Label>
            <Input
              id="contact_number"
              name="contact_number"
              type="tel"
              value={formData.contact_number}
              onChange={handleChange}
              required
              className="input-devotional"
              placeholder="e.g., 9876543210"
              pattern="[0-9]{10}"
              title="Please enter a valid 10-digit phone number"
            />
          </div>

          <Button
            type="submit"
            className="w-full btn-saffron h-12 text-lg"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                {t('submitting')}
              </>
            ) : (
              t('submit')
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default AddBhandaaraForm;
