-- Create bhandaaras table for storing community food service events
CREATE TABLE public.bhandaaras (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  organizer_name TEXT NOT NULL,
  event_date DATE NOT NULL,
  event_time TIME NOT NULL,
  address TEXT NOT NULL,
  city TEXT NOT NULL,
  food_details TEXT NOT NULL,
  contact_number TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.bhandaaras ENABLE ROW LEVEL SECURITY;

-- Public read access for all bhandaaras (anyone can view)
CREATE POLICY "Anyone can view bhandaaras" 
ON public.bhandaaras 
FOR SELECT 
USING (true);

-- Public insert access (anyone can add a bhandaara)
CREATE POLICY "Anyone can add bhandaaras" 
ON public.bhandaaras 
FOR INSERT 
WITH CHECK (true);

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_bhandaaras_updated_at
BEFORE UPDATE ON public.bhandaaras
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Create index for faster date-based queries
CREATE INDEX idx_bhandaaras_event_date ON public.bhandaaras(event_date);