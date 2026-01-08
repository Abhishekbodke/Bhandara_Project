import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'mr';

interface Translations {
  [key: string]: {
    en: string;
    mr: string;
  };
}

const translations: Translations = {
  // Header
  appName: { en: 'Bhandaara Finder', mr: 'भंडारा फाइंडर' },
  tagline: { en: 'Find Community Food Service Near You', mr: 'तुमच्या जवळचा भंडारा शोधा' },
  
  // Navigation
  home: { en: 'Home', mr: 'मुख्यपृष्ठ' },
  addBhandaara: { en: 'Add Bhandaara', mr: 'भंडारा जोडा' },
  viewAll: { en: 'View All', mr: 'सर्व पहा' },
  
  // Hero
  heroTitle: { en: 'Discover Community Bhandaaras', mr: 'समुदाय भंडारा शोधा' },
  heroSubtitle: { en: 'Find free prasad and community meals organized with love and devotion', mr: 'प्रेम आणि भक्तीने आयोजित केलेले मोफत प्रसाद आणि सामुदायिक भोजन शोधा' },
  findNearby: { en: 'Find Nearby', mr: 'जवळपास शोधा' },
  addNew: { en: 'Add New', mr: 'नवीन जोडा' },
  
  // Form Labels
  bhandaaraName: { en: 'Bhandaara Name', mr: 'भंडाऱ्याचे नाव' },
  organizerName: { en: 'Organizer Name', mr: 'आयोजकाचे नाव' },
  date: { en: 'Date', mr: 'तारीख' },
  time: { en: 'Time', mr: 'वेळ' },
  address: { en: 'Address', mr: 'पत्ता' },
  city: { en: 'City', mr: 'शहर' },
  foodDetails: { en: 'Food / Prasad Details', mr: 'अन्न / प्रसाद तपशील' },
  contactNumber: { en: 'Contact Number', mr: 'संपर्क क्रमांक' },
  submit: { en: 'Submit Bhandaara', mr: 'भंडारा सबमिट करा' },
  
  // Card Labels
  dateTime: { en: 'Date & Time', mr: 'तारीख आणि वेळ' },
  location: { en: 'Location', mr: 'स्थान' },
  food: { en: 'Food', mr: 'अन्न' },
  contact: { en: 'Contact', mr: 'संपर्क' },
  viewDetails: { en: 'View Details', mr: 'तपशील पहा' },
  
  // Filters
  searchByCity: { en: 'Search by city...', mr: 'शहरानुसार शोधा...' },
  filterByDate: { en: 'Filter by date', mr: 'तारखेनुसार फिल्टर करा' },
  allDates: { en: 'All Dates', mr: 'सर्व तारखा' },
  today: { en: 'Today', mr: 'आज' },
  thisWeek: { en: 'This Week', mr: 'या आठवड्यात' },
  
  // Messages
  noBhandaaras: { en: 'No upcoming Bhandaaras found', mr: 'कोणतेही आगामी भंडारा सापडले नाहीत' },
  addFirst: { en: 'Be the first to add one!', mr: 'प्रथम एक जोडा!' },
  submitting: { en: 'Submitting...', mr: 'सबमिट होत आहे...' },
  success: { en: 'Bhandaara added successfully!', mr: 'भंडारा यशस्वीरित्या जोडला!' },
  error: { en: 'Failed to add Bhandaara', mr: 'भंडारा जोडण्यात अयशस्वी' },
  
  // Detail Page
  backToList: { en: 'Back to List', mr: 'यादीकडे परत' },
  getDirections: { en: 'Get Directions', mr: 'दिशानिर्देश मिळवा' },
  callOrganizer: { en: 'Call Organizer', mr: 'आयोजकाला कॉल करा' },
  organizedBy: { en: 'Organized by', mr: 'यांनी आयोजित' },
  upcomingBhandaaras: { en: 'Upcoming Bhandaaras', mr: 'आगामी भंडारा' },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    const translation = translations[key];
    if (!translation) return key;
    return translation[language] || translation.en || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
