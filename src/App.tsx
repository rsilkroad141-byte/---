/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  Search, 
  ChevronDown, 
  ChevronUp, 
  Coins, 
  Home, 
  Percent, 
  Wallet, 
  Key, 
  PiggyBank, 
  Phone, 
  Mail, 
  User, 
  X, 
  Check, 
  ArrowLeft, 
  Clock, 
  Calculator, 
  Briefcase, 
  Building,
  ArrowRight,
  Info,
  Upload,
  Download,
  RefreshCw,
  Youtube,
  TrendingUp,
  ArrowLeftRight,
  RotateCw,
  Fingerprint,
  Users,
  Umbrella,
  Shield,
  MapPin,
  FileText,
  HelpCircle,
  Smartphone,
  Heart,
  Globe,
  ShoppingCart,
  MessageCircle,
  Trash2,
  LogOut,
  UserPlus,
  ExternalLink,
  Lock,
  Unlock,
  Settings
} from 'lucide-react';

// Import the generated hero image
import heroImage from './assets/images/clal_loans_hero_1782746834303.jpg';
import creditHeroDefaultImage from './assets/images/clal_credit_insurance_hero_1782835866283.jpg';
import { translations, Language } from './translations';
import customImagesConfig from './custom_images_config.json';

// FAQ Item Type
interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

// Contact Request Type
interface ContactRequest {
  id?: string;
  name: string;
  phone: string;
  email: string;
  loanType: string;
  message: string;
  timestamp?: string;
}

export default function App() {
  const [isEditingEnabled, setIsEditingEnabled] = useState(false);
  const [hasAdminAccess, setHasAdminAccess] = useState(() => {
    return localStorage.getItem('clal_is_admin_user') === 'true';
  });

  const handleActionWithAdminCheck = (action: () => void) => {
    if (isEditingEnabled) {
      action();
    }
  };

  // Custom hero image states and functions
  const [currentHeroImage, setCurrentHeroImage] = useState<string>(() => {
    return localStorage.getItem('clal_custom_hero_image') || (customImagesConfig as any)?.clal_custom_hero_image || heroImage;
  });
  const fileInputRef = React.useRef<HTMLInputElement | null>(null);

  const handleImageUpload = (file: File) => {
    if (!isEditingEnabled) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result && typeof e.target.result === 'string') {
        localStorage.setItem('clal_custom_hero_image', e.target.result);
        setCurrentHeroImage(e.target.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleImageUpload(e.target.files[0]);
    }
  };

  const resetHeroImage = () => {
    localStorage.removeItem('clal_custom_hero_image');
    setCurrentHeroImage((customImagesConfig as any)?.clal_custom_hero_image || heroImage);
  };

  // Custom savings hero image states and functions
  const [currentSavingsHeroImage, setCurrentSavingsHeroImage] = useState<string>(() => {
    return localStorage.getItem('clal_custom_savings_hero_image') || (customImagesConfig as any)?.clal_custom_savings_hero_image || heroImage;
  });
  const savingsFileInputRef = React.useRef<HTMLInputElement | null>(null);

  const handleSavingsImageUpload = (file: File) => {
    if (!isEditingEnabled) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result && typeof e.target.result === 'string') {
        localStorage.setItem('clal_custom_savings_hero_image', e.target.result);
        setCurrentSavingsHeroImage(e.target.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSavingsFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleSavingsImageUpload(e.target.files[0]);
    }
  };

  const resetSavingsHeroImage = () => {
    localStorage.removeItem('clal_custom_savings_hero_image');
    setCurrentSavingsHeroImage((customImagesConfig as any)?.clal_custom_savings_hero_image || heroImage);
  };

  // Custom logo states and functions
  const [currentLogo, setCurrentLogo] = useState<string | null>(() => {
    return localStorage.getItem('clal_custom_logo') || (customImagesConfig as any)?.clal_custom_logo || null;
  });
  const logoInputRef = React.useRef<HTMLInputElement | null>(null);

  const handleLogoUpload = (file: File) => {
    if (!isEditingEnabled) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result && typeof e.target.result === 'string') {
        localStorage.setItem('clal_custom_logo', e.target.result);
        setCurrentLogo(e.target.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleLogoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleLogoUpload(e.target.files[0]);
    }
  };

  const resetLogo = () => {
    localStorage.removeItem('clal_custom_logo');
    setCurrentLogo((customImagesConfig as any)?.clal_custom_logo || null);
  };

  // Custom card image states and functions
  const [cardImage1, setCardImage1] = useState<string | null>(() => {
    return localStorage.getItem('clal_custom_card_image_1') || (customImagesConfig as any)?.clal_custom_card_image_1 || null;
  });
  const [cardImage2, setCardImage2] = useState<string | null>(() => {
    return localStorage.getItem('clal_custom_card_image_2') || (customImagesConfig as any)?.clal_custom_card_image_2 || null;
  });
  const [cardImage3, setCardImage3] = useState<string | null>(() => {
    return localStorage.getItem('clal_custom_card_image_3') || (customImagesConfig as any)?.clal_custom_card_image_3 || null;
  });
  const [cardImage4, setCardImage4] = useState<string | null>(() => {
    return localStorage.getItem('clal_custom_card_image_4') || (customImagesConfig as any)?.clal_custom_card_image_4 || null;
  });

  const card1InputRef = React.useRef<HTMLInputElement | null>(null);
  const card2InputRef = React.useRef<HTMLInputElement | null>(null);
  const card3InputRef = React.useRef<HTMLInputElement | null>(null);
  const card4InputRef = React.useRef<HTMLInputElement | null>(null);

  const handleCardImageUpload = (cardIndex: 1 | 2 | 3 | 4, file: File) => {
    if (!isEditingEnabled) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result && typeof e.target.result === 'string') {
        localStorage.setItem(`clal_custom_card_image_${cardIndex}`, e.target.result);
        if (cardIndex === 1) setCardImage1(e.target.result);
        if (cardIndex === 2) setCardImage2(e.target.result);
        if (cardIndex === 3) setCardImage3(e.target.result);
        if (cardIndex === 4) setCardImage4(e.target.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const resetCardImage = (cardIndex: 1 | 2 | 3 | 4) => {
    localStorage.removeItem(`clal_custom_card_image_${cardIndex}`);
    if (cardIndex === 1) setCardImage1(null);
    if (cardIndex === 2) setCardImage2(null);
    if (cardIndex === 3) setCardImage3(null);
    if (cardIndex === 4) setCardImage4(null);
  };

  React.useEffect(() => {
    const handleGlobalPaste = (e: ClipboardEvent) => {
      if (e.clipboardData?.files && e.clipboardData.files[0]) {
        const file = e.clipboardData.files[0];
        if (file.type.startsWith('image/')) {
          handleImageUpload(file);
        }
      }
    };
    
    window.addEventListener('paste', handleGlobalPaste);
    return () => {
      window.removeEventListener('paste', handleGlobalPaste);
    };
  }, []);

  // State for server-side permanent custom images
  const [hasUnsavedLocalImages, setHasUnsavedLocalImages] = useState(false);
  const [isSavingImages, setIsSavingImages] = useState(false);
  const [saveImagesStatus, setSaveImagesStatus] = useState<'idle' | 'success' | 'error'>('idle');

  // Load permanent custom images on mount
  React.useEffect(() => {
    fetch('/api/custom-images')
      .then(res => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then(config => {
        if (config && typeof config === 'object') {
          if (config.clal_custom_hero_image) setCurrentHeroImage(config.clal_custom_hero_image);
          if (config.clal_custom_savings_hero_image) setCurrentSavingsHeroImage(config.clal_custom_savings_hero_image);
          if (config.clal_custom_logo) setCurrentLogo(config.clal_custom_logo);
          if (config.clal_custom_card_image_1) setCardImage1(config.clal_custom_card_image_1);
          if (config.clal_custom_card_image_2) setCardImage2(config.clal_custom_card_image_2);
          if (config.clal_custom_card_image_3) setCardImage3(config.clal_custom_card_image_3);
          if (config.clal_custom_card_image_4) setCardImage4(config.clal_custom_card_image_4);
          
          if (config.clal_custom_insurance_hero) setCurrentInsuranceHeroImage(config.clal_custom_insurance_hero);
          if (config.clal_custom_insurance_card_1) setInsuranceCardImage1(config.clal_custom_insurance_card_1);
          if (config.clal_custom_insurance_card_2) setInsuranceCardImage2(config.clal_custom_insurance_card_2);
          if (config.clal_custom_insurance_card_3) setInsuranceCardImage3(config.clal_custom_insurance_card_3);
          if (config.clal_custom_insurance_card_4) setInsuranceCardImage4(config.clal_custom_insurance_card_4);
          if (config.clal_custom_insurance_card_5) setInsuranceCardImage5(config.clal_custom_insurance_card_5);
          
          if (config.clal_custom_credit_hero) setCurrentCreditHeroImage(config.clal_custom_credit_hero);
          if (config.clal_custom_credit_card_1) setCreditCardImage1(config.clal_custom_credit_card_1);
          if (config.clal_custom_credit_card_2) setCreditCardImage2(config.clal_custom_credit_card_2);
          if (config.clal_custom_credit_card_3) setCreditCardImage3(config.clal_custom_credit_card_3);
          if (config.clal_custom_credit_card_4) setCreditCardImage4(config.clal_custom_credit_card_4);
          if (config.clal_custom_credit_card_5) setCreditCardImage5(config.clal_custom_credit_card_5);
          if (config.clal_custom_credit_card_6) setCreditCardImage6(config.clal_custom_credit_card_6);
        }
        
        // After loading the current permanent images, check if localStorage has ANY custom images that are different from server
        const keys = Object.keys(localStorage);
        const hasUnsaved = keys.some(key => {
          if (!key.startsWith('clal_custom_')) return false;
          const localVal = localStorage.getItem(key);
          if (!localVal) return false;
          return (config || {})[key] !== localVal;
        });
        setHasUnsavedLocalImages(hasUnsaved);
      })
      .catch(err => {
        console.error('Error loading permanent images:', err);
        const keys = Object.keys(localStorage);
        const hasLocal = keys.some(key => key.startsWith('clal_custom_') && localStorage.getItem(key));
        setHasUnsavedLocalImages(hasLocal);
      });
  }, []);

  const handleSaveImagesToServer = async () => {
    setIsSavingImages(true);
    setSaveImagesStatus('idle');
    try {
      const images: Record<string, string> = {};
      Object.keys(localStorage).forEach(key => {
        if (key.startsWith('clal_custom_')) {
          const val = localStorage.getItem(key);
          if (val) {
            images[key] = val;
          }
        }
      });

      const response = await fetch('/api/save-custom-images', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ images }),
      });

      if (!response.ok) throw new Error('Failed to save');
      
      setSaveImagesStatus('success');
      setTimeout(() => {
        setHasUnsavedLocalImages(false);
        setSaveImagesStatus('idle');
      }, 4000);
    } catch (err) {
      console.error(err);
      setSaveImagesStatus('error');
    } finally {
      setIsSavingImages(false);
    }
  };

  // Navigation states
  const [lang, setLang] = useState<Language>('he');
  const t = useMemo(() => translations[lang], [lang]);
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('הלוואות ומשכנתאות');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Search Database
  const searchDatabase = [
    {
      title: 'הלוואות ומשכנתאות',
      category: 'הלוואות ומשכנתאות',
      description: 'מסלולי משכנתא מותאמים אישית, משכנתא הפוכה והלוואות על חשבון קופות גמל ופנסיה',
      keywords: ['הלוואה', 'הלוואות', 'משכנתא', 'משכנתאות', 'משכנתה', 'מימון', 'ריבית', 'החזר', 'הפוכה'],
      action: () => {
        setActiveTab('הלוואות ומשכנתאות');
        setTimeout(() => {
          document.getElementById('loans-anchors')?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    },
    {
      title: 'משכנתא הפוכה',
      category: 'הלוואות ומשכנתאות',
      description: 'הלוואה לכל מטרה לבני 60 ומעלה על חשבון נכס קיים, ללא החזרים חודשיים שוטפים',
      keywords: ['הפוכה', 'משכנתא הפוכה', 'בני 60', 'גיל שלישי', 'פנסיונרים'],
      action: () => {
        setActiveTab('הלוואות ומשכנתאות');
        setTimeout(() => {
          document.getElementById('loans-anchors')?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    },
    {
      title: 'הלוואה לכל מטרה',
      category: 'הלוואות ומשכנתאות',
      description: 'הלוואה לכל מטרה בתנאים אטרקטיביים עם פריסת תשלומים נוחה ומותאמת אישית',
      keywords: ['לכל מטרה', 'הלוואה לכל מטרה', 'מימון מהיר', 'הלוואה מהירה', 'הלוואה אישית'],
      action: () => {
        handleOpenContactWithProduct('הלוואה לכל מטרה');
      }
    },
    {
      title: 'ביטוח אשראי',
      category: 'ביטוח אשראי',
      description: 'כלל ביטוח אשראי להגנה מפני סיכוני אשראי, חובות אבודים ואי-תשלום של לקוחות בארץ ובחו"ל',
      keywords: ['אשראי', 'ביטוח אשראי', 'כלל ביטוח אשראי', 'סחר חוץ', 'חובות אבודים', 'חדלות פירעון'],
      action: () => {
        setActiveTab('ביטוח אשראי');
        setTimeout(() => {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 100);
      }
    },
    {
      title: 'ביטוח רכב',
      category: 'ביטוח',
      description: 'ביטוח מקיף, חובה וצד ג\' לרכב עם הכיסויים המקצועיים ביותר',
      keywords: ['רכב', 'מכונית', 'ביטוח רכב', 'מקיף', 'חובה', 'צד ג', 'צד ג\''],
      action: () => {
        setActiveTab('ביטוח');
        setTimeout(() => {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 100);
      }
    },
    {
      title: 'ביטוח בריאות',
      category: 'ביטוח',
      description: 'ביטוחי בריאות מותאמים אישית לכיסוי ניתוחים, תרופות מחוץ לסל וטיפולים מיוחדים',
      keywords: ['בריאות', 'ביטוח בריאות', 'רפואי', 'ניתוחים', 'תרופות', 'טיפולים'],
      action: () => {
        setActiveTab('ביטוח');
        setTimeout(() => {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 100);
      }
    },
    {
      title: 'ביטוח דירה ומבנה',
      category: 'ביטוח',
      description: 'ביטוח דירה, מבנה ותכולה להגנה על הנכס היקר שלכם מפני נזקים',
      keywords: ['דירה', 'בית', 'מבנה', 'ביטוח דירה', 'תכולה', 'נזק', 'שריפה'],
      action: () => {
        setActiveTab('ביטוח');
        setTimeout(() => {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 100);
      }
    },
    {
      title: 'פנסיה, גמל וחיסכון',
      category: 'חיסכון ופיננסים',
      description: 'תכנון פנסיוני, קרנות השתלמות, קופות גמל ופוליסות חיסכון פיננסי',
      keywords: ['פנסיה', 'גמל', 'חיסכון', 'קרן השתלמות', 'פיננסי', 'השתלמות', 'קופת גמל'],
      action: () => {
        setActiveTab('חיסכון ופיננסים');
        setTimeout(() => {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 100);
      }
    },
    {
      title: 'מוקד שירות WhatsApp',
      category: 'שירות לקוחות',
      description: 'פנייה ישירה ומהירה למוקד השירות הדיגיטלי ב-WhatsApp במספר 079-607-9107',
      keywords: ['ווטסאפ', 'וואטסאפ', 'ואטסאפ', 'שירות', 'מוקד', 'whatsapp', 'תמיכה', 'טלפון', 'מספר', '079'],
      action: () => {
        window.open('https://wa.me/972796079107', '_blank');
      }
    },
    {
      title: 'פנייה לנציג / השארת פרטים',
      category: 'צור קשר',
      description: 'טופס השארת פרטים ופנייה לייעוץ בנושאי ביטוח, פיננסים ומשכנתאות',
      keywords: ['צור קשר', 'פנייה', 'נציג', 'נציגים', 'טלפון', 'השארת פרטים', 'ייעוץ', 'טופס'],
      action: () => {
        setIsContactOpen(true);
      }
    }
  ];

  // Accordion state
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [expandedInsuranceFaq, setExpandedInsuranceFaq] = useState<number | null>(null);

  // Insurance page images states and functions
  const [currentInsuranceHeroImage, setCurrentInsuranceHeroImage] = useState<string | null>(() => {
    return localStorage.getItem('clal_custom_insurance_hero') || (customImagesConfig as any)?.clal_custom_insurance_hero || null;
  });
  const [insuranceCardImage1, setInsuranceCardImage1] = useState<string | null>(() => {
    return localStorage.getItem('clal_custom_insurance_card_1') || (customImagesConfig as any)?.clal_custom_insurance_card_1 || null;
  });
  const [insuranceCardImage2, setInsuranceCardImage2] = useState<string | null>(() => {
    return localStorage.getItem('clal_custom_insurance_card_2') || (customImagesConfig as any)?.clal_custom_insurance_card_2 || null;
  });
  const [insuranceCardImage3, setInsuranceCardImage3] = useState<string | null>(() => {
    return localStorage.getItem('clal_custom_insurance_card_3') || (customImagesConfig as any)?.clal_custom_insurance_card_3 || null;
  });
  const [insuranceCardImage4, setInsuranceCardImage4] = useState<string | null>(() => {
    return localStorage.getItem('clal_custom_insurance_card_4') || (customImagesConfig as any)?.clal_custom_insurance_card_4 || null;
  });
  const [insuranceCardImage5, setInsuranceCardImage5] = useState<string | null>(() => {
    return localStorage.getItem('clal_custom_insurance_card_5') || (customImagesConfig as any)?.clal_custom_insurance_card_5 || null;
  });

  const insuranceHeroInputRef = React.useRef<HTMLInputElement | null>(null);
  const insuranceCard1InputRef = React.useRef<HTMLInputElement | null>(null);
  const insuranceCard2InputRef = React.useRef<HTMLInputElement | null>(null);
  const insuranceCard3InputRef = React.useRef<HTMLInputElement | null>(null);
  const insuranceCard4InputRef = React.useRef<HTMLInputElement | null>(null);
  const insuranceCard5InputRef = React.useRef<HTMLInputElement | null>(null);

  const handleInsuranceImageUpload = (index: number | 'hero', file: File) => {
    if (!isEditingEnabled) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result && typeof e.target.result === 'string') {
        const key = index === 'hero' ? 'clal_custom_insurance_hero' : `clal_custom_insurance_card_${index}`;
        localStorage.setItem(key, e.target.result);
        if (index === 'hero') setCurrentInsuranceHeroImage(e.target.result);
        if (index === 1) setInsuranceCardImage1(e.target.result);
        if (index === 2) setInsuranceCardImage2(e.target.result);
        if (index === 3) setInsuranceCardImage3(e.target.result);
        if (index === 4) setInsuranceCardImage4(e.target.result);
        if (index === 5) setInsuranceCardImage5(e.target.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const resetInsuranceImage = (index: number | 'hero') => {
    const key = index === 'hero' ? 'clal_custom_insurance_hero' : `clal_custom_insurance_card_${index}`;
    localStorage.removeItem(key);
    if (index === 'hero') setCurrentInsuranceHeroImage((customImagesConfig as any)?.clal_custom_insurance_hero || null);
    if (index === 1) setInsuranceCardImage1((customImagesConfig as any)?.clal_custom_insurance_card_1 || null);
    if (index === 2) setInsuranceCardImage2((customImagesConfig as any)?.clal_custom_insurance_card_2 || null);
    if (index === 3) setInsuranceCardImage3((customImagesConfig as any)?.clal_custom_insurance_card_3 || null);
    if (index === 4) setInsuranceCardImage4((customImagesConfig as any)?.clal_custom_insurance_card_4 || null);
    if (index === 5) setInsuranceCardImage5((customImagesConfig as any)?.clal_custom_insurance_card_5 || null);
  };

  // Credit Insurance image states and functions
  const [currentCreditHeroImage, setCurrentCreditHeroImage] = useState<string>(() => {
    return localStorage.getItem('clal_custom_credit_hero') || (customImagesConfig as any)?.clal_custom_credit_hero || creditHeroDefaultImage;
  });
  const [creditCardImage1, setCreditCardImage1] = useState<string | null>(() => {
    return localStorage.getItem('clal_custom_credit_card_1') || (customImagesConfig as any)?.clal_custom_credit_card_1 || null;
  });
  const [creditCardImage2, setCreditCardImage2] = useState<string | null>(() => {
    return localStorage.getItem('clal_custom_credit_card_2') || (customImagesConfig as any)?.clal_custom_credit_card_2 || null;
  });
  const [creditCardImage3, setCreditCardImage3] = useState<string | null>(() => {
    return localStorage.getItem('clal_custom_credit_card_3') || (customImagesConfig as any)?.clal_custom_credit_card_3 || null;
  });
  const [creditCardImage4, setCreditCardImage4] = useState<string | null>(() => {
    return localStorage.getItem('clal_custom_credit_card_4') || (customImagesConfig as any)?.clal_custom_credit_card_4 || null;
  });
  const [creditCardImage5, setCreditCardImage5] = useState<string | null>(() => {
    return localStorage.getItem('clal_custom_credit_card_5') || (customImagesConfig as any)?.clal_custom_credit_card_5 || null;
  });
  const [creditCardImage6, setCreditCardImage6] = useState<string | null>(() => {
    return localStorage.getItem('clal_custom_credit_card_6') || (customImagesConfig as any)?.clal_custom_credit_card_6 || null;
  });

  const creditHeroInputRef = React.useRef<HTMLInputElement | null>(null);
  const creditCard1InputRef = React.useRef<HTMLInputElement | null>(null);
  const creditCard2InputRef = React.useRef<HTMLInputElement | null>(null);
  const creditCard3InputRef = React.useRef<HTMLInputElement | null>(null);
  const creditCard4InputRef = React.useRef<HTMLInputElement | null>(null);
  const creditCard5InputRef = React.useRef<HTMLInputElement | null>(null);
  const creditCard6InputRef = React.useRef<HTMLInputElement | null>(null);

  const handleCreditImageUpload = (index: number | 'hero', file: File) => {
    if (!isEditingEnabled) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result && typeof e.target.result === 'string') {
        const key = index === 'hero' ? 'clal_custom_credit_hero' : `clal_custom_credit_card_${index}`;
        localStorage.setItem(key, e.target.result);
        if (index === 'hero') setCurrentCreditHeroImage(e.target.result);
        if (index === 1) setCreditCardImage1(e.target.result);
        if (index === 2) setCreditCardImage2(e.target.result);
        if (index === 3) setCreditCardImage3(e.target.result);
        if (index === 4) setCreditCardImage4(e.target.result);
        if (index === 5) setCreditCardImage5(e.target.result);
        if (index === 6) setCreditCardImage6(e.target.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const resetCreditImage = (index: number | 'hero') => {
    const key = index === 'hero' ? 'clal_custom_credit_hero' : `clal_custom_credit_card_${index}`;
    localStorage.removeItem(key);
    if (index === 'hero') setCurrentCreditHeroImage((customImagesConfig as any)?.clal_custom_credit_hero || creditHeroDefaultImage);
    if (index === 1) setCreditCardImage1((customImagesConfig as any)?.clal_custom_credit_card_1 || null);
    if (index === 2) setCreditCardImage2((customImagesConfig as any)?.clal_custom_credit_card_2 || null);
    if (index === 3) setCreditCardImage3((customImagesConfig as any)?.clal_custom_credit_card_3 || null);
    if (index === 4) setCreditCardImage4((customImagesConfig as any)?.clal_custom_credit_card_4 || null);
    if (index === 5) setCreditCardImage5((customImagesConfig as any)?.clal_custom_credit_card_5 || null);
    if (index === 6) setCreditCardImage6((customImagesConfig as any)?.clal_custom_credit_card_6 || null);
  };

  // Credit Insurance Portal states
  const [isCreditPortalOpen, setIsCreditPortalOpen] = useState(false);
  const [creditPortalActiveTab, setCreditPortalActiveTab] = useState<'view_limits' | 'request_limit' | 'invoice_copy'>('view_limits');
  const [creditSearchQuery, setCreditSearchQuery] = useState('');
  const [creditLimitCustomerName, setCreditLimitCustomerName] = useState('');
  const [creditLimitCustomerID, setCreditLimitCustomerID] = useState('');
  const [creditLimitRequestedAmount, setCreditLimitRequestedAmount] = useState('');
  const [isCreditLimitSubmitted, setIsCreditLimitSubmitted] = useState(false);
  const [isCreditFaqModalOpen, setIsCreditFaqModalOpen] = useState(false);
  const [expandedCreditFaqIndex, setExpandedCreditFaqIndex] = useState<number | null>(null);

  // Insurance inline form states
  const [insuranceFirstName, setInsuranceFirstName] = useState('');
  const [insuranceLastName, setInsuranceLastName] = useState('');
  const [insurancePhone, setInsurancePhone] = useState('');
  const [insuranceID, setInsuranceID] = useState('');
  const [isInsuranceFormSubmitted, setIsInsuranceFormSubmitted] = useState(false);
  const [isInsuranceCheckboxChecked, setIsInsuranceCheckboxChecked] = useState(true);
  
  // Input focus states for toggling placeholders
  const [isFirstNameFocused, setIsFirstNameFocused] = useState(false);
  const [isLastNameFocused, setIsLastNameFocused] = useState(false);
  const [isPhoneFocused, setIsPhoneFocused] = useState(false);
  const [isIDFocused, setIsIDFocused] = useState(false);

  const handleInsuranceFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!insuranceFirstName || !insuranceLastName || !insurancePhone || !insuranceID) {
      alert('נא למלא את כל השדות!');
      return;
    }
    if (!isInsuranceCheckboxChecked) {
      alert('יש לאשר את תנאי הפרטיות!');
      return;
    }

    const newLead: ContactRequest = {
      name: `${insuranceFirstName} ${insuranceLastName}`,
      phone: insurancePhone,
      email: `${insuranceID}@id.clal`,
      loanType: 'ביטוח משכנתא',
      message: `ת.ז: ${insuranceID} | פנייה ישירה מדף ביטוח משכנתא`
    };

    setLeadsHistory(prev => [newLead, ...prev]);
    setIsInsuranceFormSubmitted(true);
    
    // Clear form
    setInsuranceFirstName('');
    setInsuranceLastName('');
    setInsurancePhone('');
    setInsuranceID('');
  };

  // Calculator states
  const [calcType, setCalcType] = useState<'mortgage' | 'loan'>('mortgage');
  const [savingsActiveTrack, setSavingsActiveTrack] = useState<string>('general');
  
  // Mortgage calculator inputs
  const [propertyValue, setPropertyValue] = useState<number>(2000000);
  const [mortgageAmount, setMortgageAmount] = useState<number>(1200000);
  const [mortgageTerm, setMortgageTerm] = useState<number>(25); // years
  const [mortgageInterest, setMortgageInterest] = useState<number>(4.5); // %

  // Loan calculator inputs
  const [loanAmount, setLoanAmount] = useState<number>(100000);
  const [loanTerm, setLoanTerm] = useState<number>(60); // months
  const [loanInterest, setLoanInterest] = useState<number>(6.2); // %

  // Savings Calculator states
  const [savingsMonthlyDeposit, setSavingsMonthlyDeposit] = useState<number>(1000);
  const [savingsOneTimeDeposit, setSavingsOneTimeDeposit] = useState<number>(50000);
  const [savingsYears, setSavingsYears] = useState<number>(15);
  const [savingsYield, setSavingsYield] = useState<number>(6.5);

  // Contact Modal state
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState('משכנתא');
  const [formData, setFormData] = useState<ContactRequest>({
    name: '',
    phone: '',
    email: '',
    loanType: 'משכנתא',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  // Load initial leads from localStorage or load custom realistic ones
  const [leadsHistory, setLeadsHistory] = useState<ContactRequest[]>(() => {
    try {
      const stored = localStorage.getItem('clal_leads_history');
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.error('Error loading leads history:', e);
    }
    return [
      { id: '1', name: 'ישראל ישראלי', phone: '052-1234567', email: 'israel@gmail.com', loanType: 'משכנתא הפוכה', message: 'מעוניין בפרטים לגבי משכנתא הפוכה להורים שלי', timestamp: '30/06/2026, 09:15:30' },
      { id: '2', name: 'דניאל כהן', phone: '054-7654321', email: 'daniel.cohen@gmail.com', loanType: 'הלוואה לכל מטרה', message: 'צריך הלוואה מהירה לשיפוץ הבית', timestamp: '30/06/2026, 08:30:12' },
      { id: '3', name: 'שרה לוי', phone: '050-9998887', email: 'sara.levy@outlook.com', loanType: 'הלוואות גמל והשתלמות', message: 'פנייה בנוגע להלוואה על חשבון קרן השתלמות', timestamp: '29/06/2026, 17:45:00' }
    ];
  });

  // Secret Admin states
  const [isSecretCodeOpen, setIsSecretCodeOpen] = useState(false);
  const [secretPassword, setSecretPassword] = useState('');
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [adminErrorMsg, setAdminErrorMsg] = useState('');
  const [adminSearch, setAdminSearch] = useState('');

  // FAQ List
  const faqs = useMemo<FAQItem[]>(() => {
    if (t.loansPage && t.loansPage.faqs && t.loansPage.faqs.length > 0) {
      return t.loansPage.faqs.map((f: any) => ({
        id: f.id,
        question: f.question,
        answer: f.answer
      }));
    }
    return [
      {
        id: 1,
        question: "מי זכאי לקבל משכנתא הפוכה לבני 55 ומעלה?",
        answer: "כל בעל נכס מגורים הרשום על שמו, שהינו בגיל 55 ומעלה. אין צורך בהוכחת הכנסות, החזרי חוב קודמים או הצהרת בריאות. הנכס עצמו משמש כבטוחה יחידה להלוואה, והכספים יכולים לשמש לכל מטרה כגון השלמת הכנסה, עזרה לילדים, שיפוץ הבית, או טיפול רפואי."
      },
      {
        id: 2,
        question: "איזה בית יכול לשמש כבטוחה עבורנו?",
        answer: "נכס מגורים בבעלות מלאה של הלווים (דירה בבית משותף, בית פרטי או נכס דו-משפחתי) הרשום כחוק בלשכת רישום המקרקעין (טאבו), במינהל מקרקעי ישראל או בחברה משכנת מאושרת. הנכס צריך לעמוד בתנאי החברה ולהיות מוערך על ידי שמאי מוסמך מטעמנו."
      },
      {
        id: 3,
        question: "מהו סכום ההלוואה אותו תוכלו לקבל?",
        answer: "סכום ההלוואה נקבע בהתאם לשווי הנכס כפי שיוערך על ידי שמאי, ובשילוב עם גיל הלווה הצעיר ביותר. ככל שגיל הלווים מבוגר יותר, אחוז המימון המאושר עולה (הטווח נע לרוב בין 15% ל-50% משווי הבית המשועבד)."
      },
      {
        id: 4,
        question: "האם ניתן להגדיל את סכום ההלוואה בעתיד?",
        answer: "כן, בהחלט. במידה ושווי הנכס עלה עם השנים או שהגעתם לגיל המאפשר אחוז מימון גבוה יותר, ניתן להגיש בקשה להגדלת מסגרת האשראי או קבלת תוספת חד-פעמית, בכפוף לבדיקת שמאי מחודשת ואישור החברה."
      },
      {
        id: 5,
        question: "מהו שיעור הריבית על ההלוואה?",
        answer: "שיעור הריבית נקבע בהתאם למסלול שנבחר (למשל ריבית קבועה או משתנה, צמודה למדד או לא צמודה) וכן על פי תנאי השוק במועד העמדת ההלוואה. כלל מציעה ריביות אטרקטיביות ותחרותיות המותאמות אישית לפרופיל הפיננסי של הלקוח."
      },
      {
        id: 6,
        question: "מתי פורעים את ההלוואה?",
        answer: "במשכנתא הפוכה, הפירעון הסופי מתבצע לרוב רק לאחר פטירת הלווים (או הלווה האחרון מביניהם), או במידה והלווים מחליטים להעתיק את מגוריהם לצמיתות (למשל לדיור מוגן) ולמכור את הבית. בהלוואות רגילות, הפירעון מבוצע מדי חודש באמצעות תשלומים שוטפים של קרן וריבית."
      },
      {
        id: 7,
        question: "האם אתם ממשיכים להחזיק בבעלות על הבית?",
        answer: "כן, הבעלות המלאה על הנכס נשארת שלכם ב-100% לאורך כל חיי המשכנתא או ההלוואה. אתם רשאים להמשיך לגור בו, לשפץ אותו או להשכיר אותו. לטובת כלל נרשם רק שעבוד/הערת אזהרה עד לפירעון ההלוואה."
      },
      {
        id: 8,
        question: "האם קיימים תשלומי החזר חודשיים?",
        answer: "במשכנתא הפוכה קלאסית אין חובת החזר חודשי והריבית מצטרפת לקרן החוב (ריבית דריבית). עם זאת, ניתן לבחור במסלול של החזר חודשי חלקי (תשלום הריבית בלבד מדי חודש) על מנת לשמור על יתרת חוב קבועה."
      },
      {
        id: 9,
        question: "האם נוכל לשלם את הריבית במהלך חיי ההלוואה?",
        answer: "כן. באפשרותכם לבחור במסלול תשלום חודשי שוטף של הריבית בלבד (גרייס / בלון). הדבר מונע את הגדלת החוב המצטבר ומאפשר לכם להוריש נכס עם יתרת חוב נמוכה בהרבה לשאריכם."
      },
      {
        id: 10,
        question: "לשאלות נוספות ומרכז מידע",
        answer: "מרכז השירות והמידע של כלל עומד לרשותכם בכל שאלה. תוכלו לפנות אלינו באמצעות מילוי טופס יצירת הקשר באתר, פנייה ישירה לנציג אנושי או שיחה עם המומחים שלנו בטלפון. נשמח להעניק לכם פתרון מותאם אישית."
      }
    ];
  }, [t]);

  // Mortgage calculations
  const mortgageResults = useMemo(() => {
    const principal = mortgageAmount;
    const annualRate = mortgageInterest / 100;
    const monthlyRate = annualRate / 12;
    const totalPayments = mortgageTerm * 12;

    if (monthlyRate === 0) {
      const monthlyPayment = principal / totalPayments;
      return {
        monthlyPayment: Math.round(monthlyPayment),
        totalRepayment: Math.round(principal),
        totalInterest: 0
      };
    }

    const monthlyPayment = (principal * monthlyRate * Math.pow(1 + monthlyRate, totalPayments)) / 
                           (Math.pow(1 + monthlyRate, totalPayments) - 1);
    const totalRepayment = monthlyPayment * totalPayments;
    const totalInterest = totalRepayment - principal;

    return {
      monthlyPayment: Math.round(monthlyPayment),
      totalRepayment: Math.round(totalRepayment),
      totalInterest: Math.round(totalInterest)
    };
  }, [mortgageAmount, mortgageTerm, mortgageInterest]);

  // Loan calculations
  const loanResults = useMemo(() => {
    const principal = loanAmount;
    const annualRate = loanInterest / 100;
    const monthlyRate = annualRate / 12;
    const totalPayments = loanTerm;

    if (monthlyRate === 0) {
      const monthlyPayment = principal / totalPayments;
      return {
        monthlyPayment: Math.round(monthlyPayment),
        totalRepayment: Math.round(principal),
        totalInterest: 0
      };
    }

    const monthlyPayment = (principal * monthlyRate * Math.pow(1 + monthlyRate, totalPayments)) / 
                           (Math.pow(1 + monthlyRate, totalPayments) - 1);
    const totalRepayment = monthlyPayment * totalPayments;
    const totalInterest = totalRepayment - principal;

    return {
      monthlyPayment: Math.round(monthlyPayment),
      totalRepayment: Math.round(totalRepayment),
      totalInterest: Math.round(totalInterest)
    };
  }, [loanAmount, loanTerm, loanInterest]);

  // Savings growth calculations (compounded monthly)
  const savingsResults = useMemo(() => {
    const monthly = savingsMonthlyDeposit;
    const initial = savingsOneTimeDeposit;
    const years = savingsYears;
    const rate = savingsYield / 100;
    
    const monthlyRate = rate / 12;
    const totalMonths = years * 12;
    
    let totalInvested = initial + (monthly * totalMonths);
    let finalBalance = initial;
    
    if (monthlyRate === 0) {
      finalBalance = initial + (monthly * totalMonths);
    } else {
      const fvInitial = initial * Math.pow(1 + monthlyRate, totalMonths);
      const fvAnnuity = monthly * ((Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate);
      finalBalance = fvInitial + fvAnnuity;
    }
    
    const totalProfits = Math.max(0, finalBalance - totalInvested);
    
    return {
      totalInvested: Math.round(totalInvested),
      finalBalance: Math.round(finalBalance),
      totalProfits: Math.round(totalProfits)
    };
  }, [savingsMonthlyDeposit, savingsOneTimeDeposit, savingsYears, savingsYield]);

  // Handle contact form submission
  const handleSubmitContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert("נא למלא שם ומספר טלפון תקינים");
      return;
    }
    
    const newRequest: ContactRequest = { 
      ...formData,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toLocaleString('he-IL', { hour12: false })
    };
    
    const updatedHistory = [newRequest, ...leadsHistory];
    setLeadsHistory(updatedHistory);
    try {
      localStorage.setItem('clal_leads_history', JSON.stringify(updatedHistory));
    } catch (err) {
      console.error('Error saving lead to local storage:', err);
    }
    
    setIsSubmitted(true);
    
    // Reset form
    setFormData({
      name: '',
      phone: '',
      email: '',
      loanType: selectedProduct,
      message: ''
    });

    setTimeout(() => {
      setIsSubmitted(false);
      setIsContactOpen(false);
    }, 2500);
  };

  // Quick action: Open contact with specific product
  const handleOpenContactWithProduct = (product: string) => {
    setSelectedProduct(product);
    setFormData(prev => ({ ...prev, loanType: product }));
    setIsContactOpen(true);
  };

  return (
    <div dir={t.dir} className={`min-h-screen bg-slate-50 font-sans text-slate-800 selection:bg-blue-100 selection:text-blue-900 ${isEditingEnabled ? 'editing-enabled' : 'editing-disabled'}`}>
      
      {/* HEADER SECTION - Matches Image 1 */}
      <header className="sticky top-0 z-40 w-full bg-white border-b border-slate-100 shadow-sm transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Right side actions (appears on the right because it is first in RTL DOM order) */}
            <div className="flex items-center gap-6 sm:gap-8">

              {/* Language Switcher Dropdown */}
              <div 
                className="relative"
                onMouseLeave={() => setIsLangDropdownOpen(false)}
              >
                <button 
                  onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
                  className="flex items-center gap-1.5 px-3 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 rounded-full text-xs font-semibold cursor-pointer transition-all"
                  id="btn-lang-switcher"
                >
                  <Globe size={14} className="text-blue-600" />
                  <span>
                    {lang === 'he' ? 'עברית' : lang === 'ar' ? 'العربية' : lang === 'en' ? 'English' : 'Русский'}
                  </span>
                  <ChevronDown size={12} className={`text-slate-400 transition-transform duration-200 ${isLangDropdownOpen ? 'rotate-180' : ''}`} />
                </button>
                {isLangDropdownOpen && (
                  <div className="absolute right-0 mt-1.5 w-32 bg-white rounded-xl shadow-xl border border-slate-100 p-1 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                    <button 
                      onClick={() => { setLang('he'); setIsLangDropdownOpen(false); }} 
                      className={`w-full text-right px-3 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${lang === 'he' ? 'bg-blue-50 text-blue-900' : 'text-slate-700 hover:bg-slate-50'}`}
                    >
                      עברית
                    </button>
                    <button 
                      onClick={() => { setLang('ar'); setIsLangDropdownOpen(false); }} 
                      className={`w-full text-right px-3 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${lang === 'ar' ? 'bg-blue-50 text-blue-900' : 'text-slate-700 hover:bg-slate-50'}`}
                    >
                      العربية
                    </button>
                    <button 
                      onClick={() => { setLang('en'); setIsLangDropdownOpen(false); }} 
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${lang === 'en' ? 'bg-blue-50 text-blue-900' : 'text-slate-700 hover:bg-slate-50'}`}
                    >
                      English
                    </button>
                    <button 
                      onClick={() => { setLang('ru'); setIsLangDropdownOpen(false); }} 
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${lang === 'ru' ? 'bg-blue-50 text-blue-900' : 'text-slate-700 hover:bg-slate-50'}`}
                    >
                      Русский
                    </button>
                  </div>
                )}
              </div>

              {/* Green Portal Button */}
              <a 
                href="https://clalbit-co-il.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#9effb8] hover:bg-[#8ae8a4] active:scale-95 text-slate-900 font-bold px-6 py-2.5 rounded-full transition-all duration-200 text-[15px] shadow-sm cursor-pointer inline-flex items-center justify-center"
                id="btn-your-account"
              >
                {t.actions.toAccount}
              </a>

              {/* Search Icon button */}
              <div className="relative">
                <button 
                  onClick={() => setIsSearchOpen(!isSearchOpen)}
                  className="p-2.5 text-slate-500 hover:text-blue-900 hover:bg-slate-100 rounded-full transition-colors cursor-pointer"
                  aria-label="חיפוש"
                  id="btn-search-toggle"
                >
                  <Search size={22} />
                </button>
                
                {isSearchOpen && (
                  <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-100 p-4 z-50 flex flex-col gap-3 animate-in fade-in slide-in-from-top-3 duration-200 text-right" dir="rtl">
                    <form 
                      onSubmit={(e) => {
                        e.preventDefault();
                        const results = searchQuery.trim()
                          ? searchDatabase.filter(item => 
                              item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              item.description.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              item.keywords.some(keyword => keyword.toLowerCase().includes(searchQuery.toLowerCase()))
                            )
                          : [];
                        if (results.length > 0) {
                          results[0].action();
                          setIsSearchOpen(false);
                          setSearchQuery('');
                        }
                      }}
                      className="flex gap-2"
                    >
                      <input 
                        type="text" 
                        placeholder="מה תרצו לחפש היום? (למשל: משכנתא)" 
                        className="flex-1 px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        autoFocus
                      />
                      <button 
                        type="submit"
                        className="bg-blue-900 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-blue-800 transition-colors cursor-pointer"
                      >
                        חפש
                      </button>
                    </form>

                    {/* Results / Suggestions list */}
                    <div className="max-h-64 overflow-y-auto mt-1 custom-scrollbar">
                      {searchQuery.trim() === '' ? (
                        <div>
                          <p className="text-xs font-bold text-slate-400 mb-2">חיפושים נפוצים:</p>
                          <div className="flex flex-wrap gap-2">
                            {['משכנתא', 'הלוואה', 'ביטוח אשראי', 'ווטסאפ', 'פנסיה'].map((tag) => (
                              <button
                                key={tag}
                                type="button"
                                onClick={() => setSearchQuery(tag)}
                                className="px-3 py-1 bg-slate-50 hover:bg-slate-100 text-slate-700 rounded-lg text-xs font-semibold border border-slate-200 transition-colors cursor-pointer"
                              >
                                {tag}
                              </button>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col gap-1.5">
                          {searchDatabase.filter(item => 
                            item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            item.description.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            item.keywords.some(keyword => keyword.toLowerCase().includes(searchQuery.toLowerCase()))
                          ).length > 0 ? (
                            searchDatabase.filter(item => 
                              item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              item.description.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              item.keywords.some(keyword => keyword.toLowerCase().includes(searchQuery.toLowerCase()))
                            ).map((item, index) => (
                              <button
                                key={index}
                                type="button"
                                onClick={() => {
                                  item.action();
                                  setIsSearchOpen(false);
                                  setSearchQuery('');
                                }}
                                className="w-full text-right p-2.5 rounded-xl hover:bg-blue-50/50 hover:text-blue-900 border border-transparent hover:border-blue-100 transition-all flex flex-col gap-1 cursor-pointer group"
                              >
                                <div className="flex justify-between items-center w-full">
                                  <span className="font-bold text-sm text-slate-800 group-hover:text-blue-900 transition-colors">{item.title}</span>
                                  <span className="text-[10px] bg-slate-100 text-slate-500 font-extrabold px-2 py-0.5 rounded-full">{item.category}</span>
                                </div>
                                <p className="text-xs text-slate-500 line-clamp-1 text-right">{item.description}</p>
                              </button>
                            ))
                          ) : (
                            <div className="py-6 text-center text-slate-400 text-xs">
                              <p className="font-medium">לא נמצאו תוצאות עבור "{searchQuery}"</p>
                              <p className="mt-1 text-[11px] text-slate-300">נסו לחפש "משכנתא הפוכה", "הלוואה" או "אשראי"</p>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Middle Nav Links */}
            <nav className="hidden lg:flex items-center gap-x-8">
              {[
                'ביטוח', 
                'חיסכון ופיננסים', 
                'הלוואות ומשכנתאות', 
                'ביטוח אשראי'
              ].map((link) => {
                const labelMap: Record<string, string> = {
                  'ביטוח': t.navTabs.insurance,
                  'חיסכון ופיננסים': t.navTabs.savings,
                  'הלוואות ומשכנתאות': t.navTabs.loans,
                  'ביטוח אשראי': t.navTabs.creditInsurance
                };
                return (
                  <button
                    key={link}
                    onClick={() => {
                      setActiveTab(link);
                      if (link === 'הלוואות ומשכנתאות') {
                        document.getElementById('loans-anchors')?.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    className={`relative py-2 text-[16px] font-medium transition-all cursor-pointer ${
                      activeTab === link 
                        ? 'text-blue-700 font-bold border-b-2 border-blue-700' 
                        : 'text-slate-600 hover:text-blue-900'
                    }`}
                    id={`nav-link-${link}`}
                  >
                    {labelMap[link] || link}
                  </button>
                );
              })}
            </nav>

            {/* Left side Logo (appears on the left because it is last in RTL DOM order) */}
            <div 
              className="relative flex items-center group/logo cursor-pointer rounded-xl p-1.5 transition-all duration-200 hover:bg-slate-50 border border-transparent hover:border-slate-100/80"
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                handleActionWithAdminCheck(() => {
                  if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                    handleLogoUpload(e.dataTransfer.files[0]);
                  }
                });
              }}
              onClick={() => {
                // Scroll to top or trigger upload
                handleActionWithAdminCheck(() => logoInputRef.current?.click());
              }}
              title="לחץ להחלפת לוגו או גרור קובץ לכאן"
            >
              {currentLogo ? (
                <div className="relative flex items-center h-10">
                  <img 
                    src={currentLogo} 
                    alt="לוגו כלל" 
                    className="h-10 w-auto object-contain max-w-[180px]" 
                  />
                </div>
              ) : (
                /* Clal Logo Emblem */
                <div className="flex items-center">
                  <span className="text-[26px] font-extrabold tracking-tight text-[#16358c] ml-1">{t.logoTitle}</span>
                  {/* Visual Emblem (Infinity style custom SVG matching Clal ribbon) */}
                  <svg className="h-6 w-10 text-blue-600" viewBox="0 0 40 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M10 4C5.58 4 2 7.58 2 12C2 16.42 5.58 20 10 20C14.42 20 18 16.42 21 12C18 7.58 14.42 4 10 4Z" stroke="#16358c" strokeWidth="4" strokeLinecap="round" />
                    <path d="M30 4C34.42 4 38 7.58 38 12C38 16.42 34.42 20 30 20C25.58 20 22 16.42 19 12C22 7.58 25.58 4 30 4Z" stroke="#2ad5ff" strokeWidth="4" strokeLinecap="round" />
                    <circle cx="10" cy="12" r="2" fill="#16358c" />
                    <circle cx="30" cy="12" r="2" fill="#2ad5ff" />
                  </svg>
                  <span className="text-[20px] font-bold tracking-widest text-[#16358c] mr-2 font-mono">{t.logoSubtitle}</span>
                </div>
              )}



              <input 
                type="file" 
                ref={logoInputRef} 
                onChange={handleLogoFileChange} 
                accept="image/*" 
                className="hidden" 
              />
            </div>

          </div>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <main className="pb-16">
        {activeTab === 'ביטוח' ? (
          /* INSURANCE / MORTGAGE INSURANCE (ביטוח משכנתא) PAGE - NEW FULL PAGE */
          <div className="animate-in fade-in duration-500 text-right" dir="rtl">
            
            {/* HERO SECTION WITH DRAG & DROP & INLINE FORM - Matches Image 1 */}
            <section className="relative overflow-hidden bg-gradient-to-r from-[#eef4fc] via-[#f7fafc] to-[#e8f0fe] py-12 md:py-16 lg:py-20 border-b border-slate-100 min-h-[560px] flex items-center">
              
              {/* Soft visual background elements */}
              <div className="absolute inset-0 pointer-events-none opacity-40">
                <svg className="w-full h-full text-blue-500/10" viewBox="0 0 1000 500" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="200" cy="100" r="120" stroke="currentColor" strokeWidth="2" strokeDasharray="8 8" />
                  <circle cx="800" cy="400" r="160" stroke="currentColor" strokeWidth="2" strokeDasharray="12 6" />
                </svg>
              </div>

              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                  
                  {/* Right Column: Title, promos & Form (First in RTL grid flow) */}
                  <div className="lg:col-span-7 space-y-6 text-right">
                    
                    {/* Breadcrumb */}
                    <nav className="flex items-center space-x-1.5 space-x-reverse text-sm text-[#132a82] font-semibold mb-4 justify-start">
                      <span className="hover:underline cursor-pointer transition-colors" onClick={() => { setActiveTab('הלוואות ומשכנתאות'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>דף הבית</span>
                      <span className="text-slate-400">‹</span>
                      <span className="hover:underline cursor-pointer transition-colors" onClick={() => { setActiveTab('ביטוח'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>ביטוח</span>
                      <span className="text-slate-400">‹</span>
                      <span className="font-bold text-blue-900">ביטוח משכנתא עם כלל</span>
                    </nav>

                    {/* Header Titles */}
                    <div className="space-y-2">
                      <h1 className="text-4xl md:text-5xl lg:text-[56px] font-black text-[#132a82] tracking-tight leading-tight">
                        ביטוח משכנתא עם כלל
                      </h1>
                      <h2 className="text-2xl md:text-3xl font-bold text-blue-600">
                        תתחדשו על הבית שלכם!
                      </h2>
                    </div>

                    {/* Promos Card - Image 1 */}
                    <div className="bg-white/80 backdrop-blur-sm border-r-4 border-blue-600 p-6 rounded-l-2xl shadow-sm text-right space-y-2.5">
                      <p className="text-base md:text-[17px] text-slate-800 font-extrabold leading-relaxed">
                        עד 50% הנחה בשנה הראשונה* ועד חודשיים ראשונים חינם** בביטוח החיים למשכנתא.
                      </p>
                      <p className="text-sm md:text-base text-slate-600 font-medium">
                        בביטוח המבנה חודשיים הנחה בתעריף השנתי בשנה הראשונה בלבד.
                      </p>
                    </div>

                    {/* Quick Anchor Button */}
                    <div>
                      <button 
                        onClick={() => document.getElementById('insurance-inline-form-box')?.scrollIntoView({ behavior: 'smooth' })}
                        className="bg-blue-600 hover:bg-[#132a82] text-white font-extrabold text-[16px] px-8 py-3.5 rounded-full shadow-md hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                      >
                        לקבלת הצעה משלמת
                      </button>
                    </div>

                  </div>

                  {/* Left Column: Drag & Drop Hero Image View - Image 1 */}
                  <div className="lg:col-span-5 flex justify-center relative">
                    <div 
                      className="relative w-full max-w-md md:max-w-lg lg:max-w-none cursor-pointer group/insurancehero"
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => {
                        e.preventDefault();
                        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                          handleInsuranceImageUpload('hero', e.dataTransfer.files[0]);
                        }
                      }}
                      onClick={() => insuranceHeroInputRef.current?.click()}
                      title="לחץ להחלפת תמונה או גרור קובץ לכאן"
                    >
                      {currentInsuranceHeroImage ? (
                        <div className="relative w-full h-full flex items-center justify-center">
                          <img 
                            src={currentInsuranceHeroImage} 
                            alt="ביטוח משכנתא כלל" 
                            className="w-full h-auto max-h-[440px] object-contain rounded-3xl transition-transform duration-300 hover:scale-[1.01]"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      ) : (
                        /* Modern Isometric 3D House Vector representation styled to look like Image 1 style */
                        <div className="w-full h-[360px] rounded-3xl bg-white/50 border-2 border-dashed border-blue-200 flex flex-col items-center justify-center p-8 text-center transition-all hover:border-blue-400 hover:bg-white/80">
                          <div className="w-24 h-24 mb-4 text-blue-600 flex items-center justify-center">
                            <svg className="w-full h-full" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M60 15L15 50V105H105V50L60 15Z" fill="#e3f0ff" stroke="#132a82" strokeWidth="4" strokeLinejoin="round" />
                              <path d="M15 50L60 15L105 50" fill="none" stroke="#ff5c8a" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
                              <rect x="45" y="65" width="30" height="40" fill="#ffffff" stroke="#132a82" strokeWidth="4" />
                              <circle cx="53" cy="85" r="2" fill="#132a82" />
                              <rect x="30" y="45" width="18" height="18" rx="3" fill="#ffffff" stroke="#132a82" strokeWidth="3" />
                              <rect x="72" y="45" width="18" height="18" rx="3" fill="#ffffff" stroke="#132a82" strokeWidth="3" />
                              <path d="M5 50H115" stroke="#132a82" strokeWidth="4" strokeLinecap="round" />
                              {/* Cloud */}
                              <path d="M90 25C90 20 100 15 110 20C118 24 115 32 110 32H80C75 32 75 25 82 25C84 25 88 28 90 25Z" fill="#add1fc" opacity="0.8" />
                            </svg>
                          </div>
                          <p className="text-[#132a82] font-extrabold text-lg">גרור תמונת בית לכאן</p>
                          <p className="text-slate-500 text-sm mt-1">או לחץ להעלאת קובץ (Ctrl+V להדבקה)</p>
                        </div>
                      )}

                      <input 
                        type="file" 
                        ref={insuranceHeroInputRef} 
                        onChange={(e) => {
                          if (e.target.files && e.target.files[0]) {
                            handleInsuranceImageUpload('hero', e.target.files[0]);
                          }
                        }} 
                        accept="image/*" 
                        className="hidden" 
                      />

                      {/* Edit Hover Badge */}
                      <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md text-white text-xs font-semibold px-2.5 py-1.5 rounded-full opacity-0 group-hover/insurancehero:opacity-100 transition-opacity flex items-center gap-1 z-20">
                        <Upload size={12} />
                        <span>גרור או לחץ להחלפת תמונה</span>
                      </div>
                    </div>
                  </div>

                </div>
              </div>

            </section>

            {/* INTEGRATED HIGH FIDELITY INLINE FORM - Matches Image 1 */}
            <section id="insurance-inline-form-box" className="py-12 bg-white border-b border-slate-100 relative">
              <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <div className="bg-[#f7fafc] rounded-3xl border border-blue-100 p-8 md:p-10 shadow-lg relative overflow-hidden">
                  
                  {isInsuranceFormSubmitted ? (
                    <div className="text-center py-12 space-y-6 animate-in zoom-in-95 duration-300">
                      <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto text-green-600 shadow-inner">
                        <Check size={40} className="stroke-[3]" />
                      </div>
                      <h3 className="text-3xl font-black text-[#132a82]">תודה רבה! פנייתך התקבלה בהצלחה</h3>
                      <p className="text-slate-600 text-lg max-w-xl mx-auto font-medium">
                        הבקשה לקבלת הצעה משלמת לביטוח משכנתא נרשמה במערכות כלל ביטוח ופיננסים. נציג מקצועי יחזור אליך בהקדם האפשרי.
                      </p>
                      <button 
                        onClick={() => setIsInsuranceFormSubmitted(false)}
                        className="text-blue-600 hover:text-blue-800 font-bold underline text-base transition-all"
                      >
                        שלח פנייה נוספת
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleInsuranceFormSubmit} className="space-y-6" dir="rtl">
                      
                      <div className="text-right pb-4 border-b border-slate-100">
                        <h3 className="text-xl md:text-2xl font-black text-[#132a82]">
                          השאירו פרטים לקבלת הצעה לביטוח משכנתא
                        </h3>
                        <p className="text-slate-400 mt-1.5 text-sm font-semibold">
                          מלאו פרטים קצרים ומומחה ביטוח מטעמנו יחזור אליכם בהקדם
                        </p>
                      </div>

                      {/* Integrated Inline Form Row - Matches Image 1 Exactly on Desktop */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-center pt-2">
                        
                        {/* First Name */}
                        <div className="w-full">
                          <input 
                            type="text" 
                            required
                            value={insuranceFirstName}
                            onChange={(e) => setInsuranceFirstName(e.target.value)}
                            onFocus={() => setIsFirstNameFocused(true)}
                            onBlur={() => setIsFirstNameFocused(false)}
                            placeholder={isFirstNameFocused ? "הזינו שם פרטי" : "שם פרטי"}
                            className="w-full h-[58px] bg-white border border-[#bcccdc] rounded-xl px-4 text-right text-base text-slate-800 placeholder:text-slate-500 placeholder:font-extrabold focus:outline-none focus:border-[#132a82] focus:ring-4 focus:ring-blue-100/50 transition-all font-extrabold"
                          />
                        </div>

                        {/* Last Name */}
                        <div className="w-full">
                          <input 
                            type="text" 
                            required
                            value={insuranceLastName}
                            onChange={(e) => setInsuranceLastName(e.target.value)}
                            onFocus={() => setIsLastNameFocused(true)}
                            onBlur={() => setIsLastNameFocused(false)}
                            placeholder={isLastNameFocused ? "הזינו שם משפחה" : "שם משפחה"}
                            className="w-full h-[58px] bg-white border border-[#bcccdc] rounded-xl px-4 text-right text-base text-slate-800 placeholder:text-slate-500 placeholder:font-extrabold focus:outline-none focus:border-[#132a82] focus:ring-4 focus:ring-blue-100/50 transition-all font-extrabold"
                          />
                        </div>

                        {/* Mobile Phone */}
                        <div className="w-full">
                          <input 
                            type="tel" 
                            required
                            pattern="[0-9]*"
                            value={insurancePhone}
                            onChange={(e) => setInsurancePhone(e.target.value)}
                            onFocus={() => setIsPhoneFocused(true)}
                            onBlur={() => setIsPhoneFocused(false)}
                            placeholder={isPhoneFocused ? "לדוגמה: 0521234567" : "טלפון נייד"}
                            className="w-full h-[58px] bg-white border border-[#bcccdc] rounded-xl px-4 text-right text-base text-slate-800 placeholder:text-slate-500 placeholder:font-extrabold focus:outline-none focus:border-[#132a82] focus:ring-4 focus:ring-blue-100/50 transition-all font-extrabold"
                          />
                        </div>

                        {/* ID */}
                        <div className="w-full">
                          <input 
                            type="text" 
                            required
                            pattern="[0-9]*"
                            maxLength={9}
                            value={insuranceID}
                            onChange={(e) => setInsuranceID(e.target.value)}
                            onFocus={() => setIsIDFocused(true)}
                            onBlur={() => setIsIDFocused(false)}
                            placeholder={isIDFocused ? "9 ספרות כולל ספרת בי" : "ת.ז."}
                            className="w-full h-[58px] bg-white border border-[#bcccdc] rounded-xl px-4 text-right text-base text-slate-800 placeholder:text-slate-500 placeholder:font-extrabold focus:outline-none focus:border-[#132a82] focus:ring-4 focus:ring-blue-100/50 transition-all font-extrabold"
                          />
                        </div>

                        {/* Submit Button aligned in the same row */}
                        <div className="w-full">
                          <button 
                            type="submit"
                            className="w-full h-[58px] bg-[#132a82] hover:bg-blue-900 active:scale-95 text-white font-extrabold text-base rounded-xl shadow-md transition-all duration-200 cursor-pointer text-center"
                          >
                            תנו לי הצעה
                          </button>
                        </div>

                      </div>

                      {/* Checkbox and Disclaimer */}
                      <div className="flex items-start space-x-3 space-x-reverse text-right pt-4">
                        <button 
                          type="button"
                          onClick={() => setIsInsuranceCheckboxChecked(!isInsuranceCheckboxChecked)}
                          className={`w-6 h-6 rounded border flex items-center justify-center shrink-0 mt-0.5 transition-all ${
                            isInsuranceCheckboxChecked ? 'bg-blue-600 border-blue-600 text-white' : 'border-[#bcccdc] bg-white hover:border-slate-400'
                          }`}
                        >
                          {isInsuranceCheckboxChecked && <Check size={16} className="stroke-[3]" />}
                        </button>
                        <p className="text-slate-500 text-xs leading-relaxed font-semibold">
                          המידע האישי שתמסור לכלל יימסר מרצונך ובהסכמתך, ובלעדיו לא ניתן יהיה לקבל את השירות. ידוע לי שעל השירותים חלים <span className="text-blue-600 hover:underline cursor-pointer">תנאי הגישה</span> ו<span className="text-blue-600 hover:underline cursor-pointer">ומדיניות הפרטיות</span>, הכוללים גם פירוט אודות מטרות השימוש במידע, למי יימסר, דרכי ההתקשרות עם הממונה על הגנת הפרטיות וזכויותיך לעיון ולתיקון המידע.
                        </p>
                      </div>

                    </form>
                  )}

                </div>

              </div>
            </section>

            {/* SECTION 2: BENEFITS "ביטוח משכנתא עם הטבות משתלמות במיוחד" - Matches Image 2 */}
            <section className="py-16 md:py-24 bg-[#ffffff]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                  
                  {/* Right side: Texts (RTL flow) */}
                  <div className="lg:col-span-7 space-y-6 text-right">
                    <h3 className="text-3xl md:text-4xl lg:text-[40px] font-black text-[#132a82] tracking-tight leading-tight">
                      ביטוח משכנתא עם הטבות משתלמות במיוחד
                    </h3>
                    <h4 className="text-xl md:text-2xl font-bold text-blue-600">
                      הבנק חייב אתכם לעשות ביטוח משכנתא על הדירה? זה לטובתכם!
                    </h4>
                    <div className="space-y-4 text-slate-600 text-base md:text-[17px] leading-relaxed font-semibold">
                      <p>
                        ביטוח המשכנתא מבית כלל ביטוח ופיננסים***, משלב ביטוח חיים וביטוח מבנה, ובכך מעניק רשת ביטחון כלכלית במקרה של נזק לדירה או חלילה פטירה של הלווים.
                      </p>
                      <p>
                        מה עוד לטובתכם? הצעת המחיר המשתלמת שתתקבל בהתאם לצרכים שלכם.
                      </p>
                    </div>
                  </div>

                  {/* Left side: Laptop View image or fallback Mockup - Image 2 */}
                  <div className="lg:col-span-5 flex justify-center">
                    <div 
                      className="relative w-full max-w-md md:max-w-lg lg:max-w-none cursor-pointer group/card1"
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => {
                        e.preventDefault();
                        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                          handleInsuranceImageUpload(1, e.dataTransfer.files[0]);
                        }
                      }}
                      onClick={() => insuranceCard1InputRef.current?.click()}
                      title="לחץ להחלפת תמונה או גרור קובץ לכאן"
                    >
                      {insuranceCardImage1 ? (
                        <img 
                          src={insuranceCardImage1} 
                          alt="הטבות ביטוח משכנתא" 
                          className="w-full h-auto object-contain rounded-2xl shadow-md transition-transform duration-300 hover:scale-[1.01]"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        /* Beautiful Responsive Browser mockup */
                        <div className="w-full h-[280px] rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between p-4 shadow-lg overflow-hidden transition-all hover:border-blue-400 group-hover/card1:shadow-xl">
                          <div className="flex items-center space-x-2 space-x-reverse pb-2 border-b border-slate-200">
                            <div className="w-3.5 h-3.5 rounded-full bg-red-400" />
                            <div className="w-3.5 h-3.5 rounded-full bg-yellow-400" />
                            <div className="w-3.5 h-3.5 rounded-full bg-green-400" />
                            <div className="h-4 bg-slate-200 rounded-md w-1/2 mr-4" />
                          </div>
                          <div className="flex-1 flex flex-col items-center justify-center space-y-3">
                            <Smartphone size={40} className="text-blue-600 animate-pulse" />
                            <p className="text-slate-700 font-extrabold text-base">מחשבון הצעה מהירה</p>
                            <p className="text-slate-400 text-xs">גררו את צילום המחשב הנייד לכאן</p>
                          </div>
                          <div className="h-6 bg-slate-100 rounded-b-xl flex items-center justify-center text-[10px] text-slate-400 font-mono">
                            CLAL_LAPTOP_MOCKUP
                          </div>
                        </div>
                      )}

                      <input 
                        type="file" 
                        ref={insuranceCard1InputRef} 
                        onChange={(e) => {
                          if (e.target.files && e.target.files[0]) {
                            handleInsuranceImageUpload(1, e.target.files[0]);
                          }
                        }} 
                        accept="image/*" 
                        className="hidden" 
                      />

                      <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md text-white text-xs font-semibold px-2.5 py-1.5 rounded-full opacity-0 group-hover/card1:opacity-100 transition-opacity flex items-center gap-1 z-20">
                        <Upload size={12} />
                        <span>החלף תמונה</span>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </section>

            {/* SECTION 3: IMPORTANCE "איזה ביטוח צריך לעשות למשכנתא ולמה זה חשוב?" - Matches Image 3 */}
            <section className="py-16 md:py-24 bg-[#f8fafc] border-y border-slate-100">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                  
                  {/* Left Column: Flat graphic vector illustrating calculations / house - Image 3 */}
                  <div className="lg:col-span-5 flex justify-center">
                    <div 
                      className="relative w-full max-w-md md:max-w-lg lg:max-w-none cursor-pointer group/card2"
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => {
                        e.preventDefault();
                        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                          handleInsuranceImageUpload(2, e.dataTransfer.files[0]);
                        }
                      }}
                      onClick={() => insuranceCard2InputRef.current?.click()}
                      title="לחץ להחלפת תמונה או גרור קובץ לכאן"
                    >
                      {insuranceCardImage2 ? (
                        <img 
                          src={insuranceCardImage2} 
                          alt="מה כולל ביטוח משכנתא" 
                          className="w-full h-auto object-contain rounded-2xl shadow-sm transition-transform duration-300 hover:scale-[1.01]"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        /* Beautiful flat SVG art of coin + house + calculator */
                        <div className="w-full h-[280px] rounded-2xl bg-white border border-slate-100 flex flex-col items-center justify-center p-6 shadow-sm hover:shadow-md transition-shadow">
                          <svg className="w-40 h-40 text-blue-600" viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect x="20" y="50" width="70" height="70" rx="12" fill="#e8f4ff" stroke="#132a82" strokeWidth="3" />
                            <path d="M20 70L55 40L90 70" stroke="#ff5c8a" strokeWidth="4" strokeLinecap="round" />
                            <rect x="80" y="80" width="60" height="60" rx="8" fill="#ffffff" stroke="#132a82" strokeWidth="3" />
                            <circle cx="95" cy="95" r="3" fill="#132a82" />
                            <circle cx="110" cy="95" r="3" fill="#132a82" />
                            <circle cx="125" cy="95" r="3" fill="#132a82" />
                            <circle cx="95" cy="110" r="3" fill="#132a82" />
                            <circle cx="110" cy="110" r="3" fill="#132a82" />
                            <circle cx="125" cy="110" r="3" fill="#132a82" />
                            <rect x="90" y="122" width="40" height="10" rx="2" fill="#ff5c8a" />
                            {/* Gold Coin */}
                            <circle cx="120" cy="45" r="18" fill="#fef3c7" stroke="#d97706" strokeWidth="3" />
                            <text x="120" y="50" fill="#b45309" fontSize="16" fontWeight="bold" textAnchor="middle">₪</text>
                            {/* Dotted Connection line */}
                            <path d="M85 55 Q105 55 105 75" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 4" />
                          </svg>
                          <p className="text-slate-600 font-extrabold text-sm mt-3">דירה, מחשבון ומטבע זהב</p>
                          <p className="text-slate-400 text-xs">גררו את הציור לכאן</p>
                        </div>
                      )}

                      <input 
                        type="file" 
                        ref={insuranceCard2InputRef} 
                        onChange={(e) => {
                          if (e.target.files && e.target.files[0]) {
                            handleInsuranceImageUpload(2, e.target.files[0]);
                          }
                        }} 
                        accept="image/*" 
                        className="hidden" 
                      />

                      <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md text-white text-xs font-semibold px-2.5 py-1.5 rounded-full opacity-0 group-hover/card2:opacity-100 transition-opacity flex items-center gap-1 z-20">
                        <Upload size={12} />
                        <span>החלף תמונה</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Texts & Action button - Image 3 */}
                  <div className="lg:col-span-7 space-y-6 text-right">
                    <h3 className="text-3xl md:text-4xl font-black text-[#132a82] tracking-tight leading-tight">
                      איזה ביטוח צריך לעשות למשכנתא ולמה זה חשוב?
                    </h3>
                    <div className="space-y-4 text-slate-600 text-base md:text-[17px] leading-relaxed font-semibold">
                      <p>
                        צעד אחרון לקראת הגשמת החלום של רכישת דירה, יש לדאוג לביטוח משכנתא. ביטוח משכנתא מאפשר לשלב שני ביטוחים – האחד הוא ביטוח חיים, והשני הוא ביטוח דירה (מבנה).
                      </p>
                      <p>
                        עשינו לכם סדר בכל מה שצריך לדעת על ביטוח משכנתא.
                      </p>
                    </div>
                    <div>
                      <button 
                        onClick={() => handleOpenContactWithProduct('ביטוח משכנתא (ריסק ומבנה)')}
                        className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-[#132a82] font-black border-2 border-slate-200 px-8 py-3 rounded-full text-base transition-all duration-200 hover:border-blue-600 cursor-pointer"
                      >
                        <span>למידע נוסף</span>
                        <ArrowLeft size={16} />
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            </section>

            {/* SECTION 4: WHY CLAL? "למה כדאי לרכוש ביטוח משכנתא אצלנו?" - Matches Image 4 Top */}
            <section className="py-16 md:py-24 bg-[#ffffff]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:text-right">
                
                <h3 className="text-3xl md:text-4xl font-black text-[#132a82] mb-12 text-center">
                  למה כדאי לרכוש ביטוח משכנתא אצלנו?
                </h3>

                {/* Grid of 4 Cards (RTL Flow) */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  
                  {/* Item 1: ביצוע שינויים */}
                  <div className="bg-[#f8fafc] rounded-3xl p-8 border border-slate-100 flex flex-col items-center justify-between text-center hover:shadow-lg transition-all duration-300">
                    <div className="w-16 h-16 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-6 shadow-sm border border-blue-100">
                      <Fingerprint size={32} />
                    </div>
                    <h4 className="text-xl font-black text-[#132a82] leading-snug">
                      ביצוע שינויים בהתאם לצרכים האישיים
                    </h4>
                  </div>

                  {/* Item 2: חיסכון בדמי ביטוח */}
                  <div className="bg-[#f8fafc] rounded-3xl p-8 border border-slate-100 flex flex-col items-center justify-between text-center hover:shadow-lg transition-all duration-300">
                    <div className="w-16 h-16 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-6 shadow-sm border border-blue-100">
                      <Coins size={32} />
                    </div>
                    <h4 className="text-xl font-black text-[#132a82] leading-snug">
                      חיסכון בדמי הביטוח החודשיים
                    </h4>
                  </div>

                  {/* Item 3: שמירה על הביטחון */}
                  <div className="bg-[#f8fafc] rounded-3xl p-8 border border-slate-100 flex flex-col items-center justify-between text-center hover:shadow-lg transition-all duration-300">
                    <div className="w-16 h-16 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-6 shadow-sm border border-blue-100">
                      <Users size={32} />
                    </div>
                    <h4 className="text-xl font-black text-[#132a82] leading-snug">
                      שמירה על הביטחון הכלכלי של המשפחה
                    </h4>
                  </div>

                  {/* Item 4: אחריות צד שלישי */}
                  <div className="bg-[#f8fafc] rounded-3xl p-8 border border-slate-100 flex flex-col items-center justify-between text-center hover:shadow-lg transition-all duration-300">
                    <div className="w-16 h-16 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-6 shadow-sm border border-blue-100">
                      <Umbrella size={32} />
                    </div>
                    <h4 className="text-xl font-black text-[#132a82] leading-snug">
                      הוספת ביטוח אחריות צד שלישי
                    </h4>
                  </div>

                </div>

              </div>
            </section>

            {/* SECTION 5: THINGS TO KNOW "דברים שחשוב לדעת על ביטוח משכנתא" - Matches Image 4 Bottom */}
            <section className="py-16 md:py-24 bg-[#eef4fc]/40 border-t border-b border-blue-50">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <h3 className="text-3xl md:text-4xl font-black text-[#132a82] mb-16 text-center">
                  דברים שחשוב לדעת על ביטוח משכנתא
                </h3>

                {/* Grid of 4 numbered items (RTL Flow) */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 text-right">
                  
                  {/* Step 1 */}
                  <div className="flex flex-col items-start space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-blue-600 text-white font-black text-xl flex items-center justify-center shrink-0 shadow-md">
                        1
                      </div>
                      <h4 className="text-lg font-extrabold text-[#132a82]">למי זה מיועד?</h4>
                    </div>
                    <p className="text-slate-600 text-[15px] leading-relaxed font-semibold">
                      ביטוח משכנתא מיועד לכל מי שנוטל הלוואת משכנתא מהבנק לצורך רכישת דירה.
                    </p>
                  </div>

                  {/* Step 2 */}
                  <div className="flex flex-col items-start space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-blue-600 text-white font-black text-xl flex items-center justify-center shrink-0 shadow-md">
                        2
                      </div>
                      <h4 className="text-lg font-extrabold text-[#132a82]">הגנה על העתיד</h4>
                    </div>
                    <p className="text-slate-600 text-[15px] leading-relaxed font-semibold">
                      ביטוח משכנתא מבטיח את עתידם הכלכלי של בני המשפחה או מוטבים אחרים.
                    </p>
                  </div>

                  {/* Step 3 */}
                  <div className="flex flex-col items-start space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-blue-600 text-white font-black text-xl flex items-center justify-center shrink-0 shadow-md">
                        3
                      </div>
                      <h4 className="text-lg font-extrabold text-[#132a82]">חופש הבחירה</h4>
                    </div>
                    <p className="text-slate-600 text-[15px] leading-relaxed font-semibold">
                      ניתן לרכוש את ביטוח המשכנתא מכל גורם שתבחרו (לא חובה דרך סוכנות הבנק).
                    </p>
                  </div>

                  {/* Step 4 */}
                  <div className="flex flex-col items-start space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-blue-600 text-white font-black text-xl flex items-center justify-center shrink-0 shadow-md">
                        4
                      </div>
                      <h4 className="text-lg font-extrabold text-[#132a82]">הטבות מס</h4>
                    </div>
                    <p className="text-slate-600 text-[15px] leading-relaxed font-semibold">
                      הטבות מס על ביטוח המשכנתא***** דרך סעיפי פקודת מס הכנסה.
                    </p>
                  </div>

                </div>

              </div>
            </section>

            {/* SECTION 6 & 7: DETAILED BUILDING VS LIFE INSURANCE BANNERS - Matches Image 5 & 6 */}
            <section className="py-16 md:py-24 bg-[#ffffff]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
                
                {/* 6: Building Insurance Section - Image 5 */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                  
                  {/* Text Column Right */}
                  <div className="lg:col-span-7 space-y-6 text-right">
                    <div className="inline-block bg-blue-50 text-blue-700 text-xs font-black tracking-widest uppercase px-3.5 py-1.5 rounded-full">
                      כיסוי לנכס ולמבנה
                    </div>
                    <h3 className="text-3xl md:text-4xl font-black text-[#132a82] tracking-tight leading-tight">
                      מהי פוליסת ביטוח מבנה למשכנתא?
                    </h3>
                    <div className="space-y-4 text-slate-600 text-base md:text-[17px] leading-relaxed font-semibold">
                      <p>
                        ביטוח מבנה לבעלי משכנתא הוא ביטוח המכסה את הנזקים הפיזיים שעלולים להיגרם למבנה הדירה בגינה נלקחה המשכנתא. אם לצורך רכישת הדירה נטלתם משכנתא, סביר מאוד להניח שהבנק דורש מכם רכישת ביטוח מבנה למשכנתא.
                      </p>
                      <p>
                        כידוע, כאשר הבנק נותן משכנתא ללווה, הוא רושם שעבוד על הדירה, אשר מהווה ערבון להחזר המשכנתא. ביטוח מבנה למשכנתא מאפשר לבנק להיות מכוסה, במקרה שנגרמים למבנה נזקים אשר מורידים את ערך הדירה.
                      </p>
                    </div>
                  </div>

                  {/* Graphic Column Left - Image 5 */}
                  <div className="lg:col-span-5 flex justify-center">
                    <div 
                      className="relative w-full max-w-md md:max-w-lg lg:max-w-none cursor-pointer group/card3"
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => {
                        e.preventDefault();
                        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                          handleInsuranceImageUpload(3, e.dataTransfer.files[0]);
                        }
                      }}
                      onClick={() => insuranceCard3InputRef.current?.click()}
                      title="לחץ להחלפת תמונה או גרור קובץ לכאן"
                    >
                      {insuranceCardImage3 ? (
                        <img 
                          src={insuranceCardImage3} 
                          alt="ביטוח מבנה למשכנתא" 
                          className="w-full h-auto object-contain rounded-2xl shadow-sm transition-transform duration-300 hover:scale-[1.01]"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        /* Beautiful official-style policy document design SVG */
                        <div className="w-full h-[280px] rounded-2xl bg-gradient-to-tr from-[#e0eafc] to-[#cfdef3] flex flex-col items-center justify-center p-6 shadow-sm">
                          <svg className="w-32 h-32 text-blue-800" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect x="25" y="15" width="50" height="70" rx="6" fill="#ffffff" stroke="#132a82" strokeWidth="3" />
                            <line x1="35" y1="30" x2="65" y2="30" stroke="#132a82" strokeWidth="3" strokeLinecap="round" />
                            <line x1="35" y1="42" x2="55" y2="42" stroke="#132a82" strokeWidth="3" strokeLinecap="round" />
                            <line x1="35" y1="54" x2="65" y2="54" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
                            <circle cx="62" cy="65" r="8" fill="#ff5c8a" />
                            <path d="M59 65L61 67L65 63" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
                          </svg>
                          <p className="text-[#132a82] font-extrabold text-sm mt-3">פוליסת ביטוח מבנה</p>
                          <p className="text-slate-500 text-xs">גררו את צילום הפוליסה לכאן</p>
                        </div>
                      )}

                      <input 
                        type="file" 
                        ref={insuranceCard3InputRef} 
                        onChange={(e) => {
                          if (e.target.files && e.target.files[0]) {
                            handleInsuranceImageUpload(3, e.target.files[0]);
                          }
                        }} 
                        accept="image/*" 
                        className="hidden" 
                      />

                      <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md text-white text-xs font-semibold px-2.5 py-1.5 rounded-full opacity-0 group-hover/card3:opacity-100 transition-opacity flex items-center gap-1 z-20">
                        <Upload size={12} />
                        <span>החלף תמונה</span>
                      </div>
                    </div>
                  </div>

                </div>

                {/* 7: Life Insurance Section - Image 6 */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-8">
                  
                  {/* Graphic Column Left - Image 6 */}
                  <div className="lg:col-span-5 flex justify-center order-last lg:order-first">
                    <div 
                      className="relative w-full max-w-md md:max-w-lg lg:max-w-none cursor-pointer group/card4"
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => {
                        e.preventDefault();
                        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                          handleInsuranceImageUpload(4, e.dataTransfer.files[0]);
                        }
                      }}
                      onClick={() => insuranceCard4InputRef.current?.click()}
                      title="לחץ להחלפת תמונה או גרור קובץ לכאן"
                    >
                      {insuranceCardImage4 ? (
                        <img 
                          src={insuranceCardImage4} 
                          alt="ביטוח חיים למשכנתא" 
                          className="w-full h-auto object-contain rounded-2xl shadow-sm transition-transform duration-300 hover:scale-[1.01]"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        /* Heart + House illustration SVG */
                        <div className="w-full h-[280px] rounded-2xl bg-gradient-to-tr from-[#fbc2eb] to-[#a6c1ee] flex flex-col items-center justify-center p-6 shadow-sm">
                          <svg className="w-32 h-32" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect x="35" y="45" width="30" height="30" rx="4" fill="#ffffff" stroke="#132a82" strokeWidth="3" />
                            <path d="M30 48L50 30L70 48" stroke="#ff5c8a" strokeWidth="4" strokeLinecap="round" />
                            <path d="M50 38C42 22 18 25 18 42C18 60 45 78 50 82C55 78 82 60 82 42C82 25 58 22 50 38Z" fill="#ff5c8a" opacity="0.3" stroke="#ff5c8a" strokeWidth="2" />
                          </svg>
                          <p className="text-white font-extrabold text-sm mt-3">בית עטוף בלב מגונן</p>
                          <p className="text-white/80 text-xs">גררו את התמונה לכאן</p>
                        </div>
                      )}

                      <input 
                        type="file" 
                        ref={insuranceCard4InputRef} 
                        onChange={(e) => {
                          if (e.target.files && e.target.files[0]) {
                            handleInsuranceImageUpload(4, e.target.files[0]);
                          }
                        }} 
                        accept="image/*" 
                        className="hidden" 
                      />

                      <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md text-white text-xs font-semibold px-2.5 py-1.5 rounded-full opacity-0 group-hover/card4:opacity-100 transition-opacity flex items-center gap-1 z-20">
                        <Upload size={12} />
                        <span>החלף תמונה</span>
                      </div>
                    </div>
                  </div>

                  {/* Text Column Right */}
                  <div className="lg:col-span-7 space-y-6 text-right">
                    <div className="inline-block bg-pink-50 text-pink-700 text-xs font-black tracking-widest uppercase px-3.5 py-1.5 rounded-full">
                      הגנה ובטחון למשפחה
                    </div>
                    <h3 className="text-3xl md:text-4xl font-black text-[#132a82] tracking-tight leading-tight">
                      מהי פוליסת ביטוח חיים למשכנתא?
                    </h3>
                    <div className="space-y-4 text-slate-600 text-base md:text-[17px] leading-relaxed font-semibold">
                      <p>
                        פוליסת ביטוח חיים למשכנתא היא פוליסת ביטוח למקרה מוות, שנועדה להבטיח את פירעון הלוואת המשכנתא לבנק, במקרה, חלילה, שהלווה נפטר.
                      </p>
                      <p>
                        בדומה לביטוח מבנה למשכנתא, גם ביטוח חיים למשכנתא נועד להגן על הבנק, אך בפועל הוא מגן גם על בני משפחתו של הלווה.
                      </p>
                    </div>
                  </div>

                </div>

              </div>
            </section>

            {/* SECTION 8: PRODUCT CARDS "איזה ביטוח משכנתא אתם צריכים?" - Matches Image 7 */}
            <section className="py-16 md:py-24 bg-[#f8fafc] border-t border-slate-100">
              <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <h3 className="text-3xl md:text-4xl font-black text-[#132a82] mb-16 text-center">
                  איזה ביטוח משכנתא אתם צריכים?
                </h3>

                {/* 2 Side-by-Side Cards (RTL Flow) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  
                  {/* Card 1: ביטוח חיים למשכנתא */}
                  <div className="bg-white rounded-3xl p-8 shadow-md border border-slate-100 flex flex-col justify-between items-center text-center hover:shadow-xl transition-all duration-300">
                    <div className="space-y-6 flex flex-col items-center w-full">
                      <div className="w-20 h-20 rounded-2xl bg-pink-50 text-pink-600 flex items-center justify-center shadow-sm">
                        <Heart size={40} className="fill-pink-200" />
                      </div>
                      
                      <h4 className="text-[26px] font-black text-slate-800">ביטוח חיים למשכנתא</h4>
                      
                      <p className="text-slate-600 text-base leading-relaxed px-2 font-medium">
                        מבטיחה את החזר יתרת הלוואת המשכנתא או את סכום הביטוח**** במועד פטירת המבוטח צמוד למדד, הגבוה מביניהם, לבנק במקרה פטירה של הלווים.
                      </p>
                    </div>

                    <div className="w-full mt-8 pt-6 border-t border-slate-100 flex flex-col items-center">
                      <p className="text-sm font-extrabold text-slate-400 mb-3">המוצרים שלנו:</p>
                      <button 
                        onClick={() => handleOpenContactWithProduct('ריסק משכנתא+ (ביטוח חיים)')}
                        className="inline-flex items-center space-x-2 space-x-reverse text-blue-600 hover:text-blue-800 font-extrabold text-base transition-all group/link cursor-pointer"
                      >
                        <span className="font-black transition-transform group-hover/link:-translate-x-1">‹</span>
                        <span>ריסק משכנתא+</span>
                      </button>
                    </div>
                  </div>

                  {/* Card 2: ביטוח מבנה למשכנתא */}
                  <div className="bg-white rounded-3xl p-8 shadow-md border border-slate-100 flex flex-col justify-between items-center text-center hover:shadow-xl transition-all duration-300">
                    <div className="space-y-6 flex flex-col items-center w-full">
                      <div className="w-20 h-20 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shadow-sm">
                        <Umbrella size={40} />
                      </div>
                      
                      <h4 className="text-[26px] font-black text-slate-800">ביטוח מבנה למשכנתא</h4>
                      
                      <p className="text-slate-600 text-base leading-relaxed px-2 font-medium">
                        כיסוי מקיף למבנה הדירה וערכה בספרי השעבוד, מפני נזקי שריפות, פיצוצים, נזקי צנרת או נזקי מזג אוויר ורעידות אדמה המשועבדת לבנק.
                      </p>
                    </div>

                    <div className="w-full mt-8 pt-6 border-t border-slate-100 flex flex-col items-center">
                      <p className="text-sm font-extrabold text-slate-400 mb-3">המוצרים שלנו:</p>
                      <button 
                        onClick={() => handleOpenContactWithProduct('ביטוח מבנה דירה משועבד')}
                        className="inline-flex items-center space-x-2 space-x-reverse text-blue-600 hover:text-blue-800 font-extrabold text-base transition-all group/link cursor-pointer"
                      >
                        <span className="font-black transition-transform group-hover/link:-translate-x-1">‹</span>
                        <span>ביטוח מבנה דירה משועבד</span>
                      </button>
                    </div>
                  </div>

                </div>

              </div>
            </section>

            {/* SECTION 9: MOBILE APP PROMO - Matches Image 1 Exactly (White/light high-fidelity) */}
            <section className="py-16 md:py-24 bg-[#ffffff] relative overflow-hidden border-b border-slate-100" dir="rtl">
              
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center font-sans">
                  
                  {/* Right Column: Text and Button (RTL First) */}
                  <div className="lg:col-span-7 space-y-6 text-right order-1 lg:order-2">
                    <h3 className="text-4xl md:text-5xl lg:text-[52px] font-black text-[#132a82] leading-[1.15] tracking-tight">
                      רוצים להתעדכן ולבצע<br />שינויים במהירות?
                    </h3>
                    <p className="text-xl md:text-2xl text-[#1a3b8b] font-black tracking-tight">
                      אפליקציית כלל ביטוח ופיננסים מחכה לכם!
                    </p>
                    <div className="pt-4">
                      <button 
                        onClick={() => alert('הורדת אפליקציית כלל: הקישור נשלח למכשירך!')}
                        className="bg-[#132a82] hover:bg-blue-900 active:scale-95 text-white font-black text-lg px-14 py-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer text-center"
                      >
                        להורדת
                      </button>
                    </div>
                  </div>

                  {/* Left Column: Phone Image inside Light Blue Backdrop Circle */}
                  <div className="lg:col-span-5 flex justify-center items-center order-2 lg:order-1 relative py-8">
                    
                    {/* Light blue soft backdrop circle - matches screenshot */}
                    <div className="absolute w-[340px] h-[340px] sm:w-[400px] sm:h-[400px] rounded-full bg-[#e6f1fc]/90 -z-10" />

                    <div 
                      className="relative cursor-pointer group/card5"
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => {
                        e.preventDefault();
                        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                          handleInsuranceImageUpload(5, e.dataTransfer.files[0]);
                        }
                      }}
                      onClick={() => insuranceCard5InputRef.current?.click()}
                      title="לחץ להחלפת תמונה או גרור קובץ לכאן"
                    >
                      {insuranceCardImage5 ? (
                        <img 
                          src={insuranceCardImage5} 
                          alt="אפליקציית כלל" 
                          className="w-[270px] h-[550px] object-cover rounded-[48px] border-[10px] border-[#2d3748] shadow-2xl transition-transform duration-300 hover:scale-[1.01]"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        /* High-Fidelity Custom Styled iOS Device Frame with App UI inside - Matches Image 1 Exactly */
                        <div className="w-[270px] h-[550px] bg-[#1a1a1a] rounded-[48px] border-[10px] border-[#2d3748] shadow-2xl relative overflow-hidden flex flex-col shrink-0">
                          {/* Screen Notch */}
                          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-[#2d3748] rounded-b-2xl z-30 flex items-center justify-around px-4">
                            <span className="w-1.5 h-1.5 rounded-full bg-slate-800" />
                            <span className="w-12 h-1 bg-slate-900 rounded-full" />
                          </div>

                          {/* App Inside Container */}
                          <div className="flex-1 bg-gradient-to-b from-[#f8fafc] via-[#eef2f6] to-[#e2e8f0] p-4 pt-10 flex flex-col justify-between text-slate-800 font-sans select-none relative z-10 text-right">
                            
                            {/* App Header (Logo) */}
                            <div className="flex flex-col items-center justify-center pt-2 pb-2">
                              <div className="flex items-center gap-1.5 justify-center">
                                {/* Clal visual style logo */}
                                <div className="flex flex-col -space-y-1 items-end">
                                  <span className="text-sm font-black text-[#132a82] tracking-tight leading-tight">כלל</span>
                                  <span className="text-[7px] font-bold text-slate-500 tracking-tighter leading-none">ביטוח ופיננסים</span>
                                </div>
                                <div className="w-6 h-6 flex flex-col justify-between py-1">
                                  <div className="h-1 bg-[#132a82] rounded-full w-4" />
                                  <div className="h-1 bg-blue-500 rounded-full w-5" />
                                  <div className="h-1 bg-teal-400 rounded-full w-3" />
                                </div>
                              </div>
                            </div>

                            {/* App Inputs (Middle) */}
                            <div className="space-y-3 px-1 flex-1 flex flex-col justify-center">
                              
                              {/* Input 1: מספר נייד */}
                              <div className="relative">
                                <div className="w-full h-11 bg-white/95 border border-slate-200 rounded-2xl px-3 flex items-center justify-end text-right text-slate-400 shadow-sm">
                                  <span className="text-xs font-bold text-slate-400">מספר נייד</span>
                                </div>
                              </div>

                              {/* Input 2: תעודת זהות */}
                              <div className="relative">
                                <div className="w-full h-11 bg-white/95 border border-slate-200 rounded-2xl px-3 flex items-center justify-end text-right text-slate-400 shadow-sm">
                                  <span className="text-xs font-bold text-slate-400">תעודת זהות</span>
                                </div>
                              </div>

                              {/* Checkbox row */}
                              <div className="flex items-center gap-1.5 justify-end px-1">
                                <span className="text-[8px] font-bold text-slate-500">אני מאשר/ת את <span className="underline text-blue-600">תנאי השימוש</span></span>
                                <div className="w-3.5 h-3.5 rounded border border-blue-500 flex items-center justify-center bg-blue-50">
                                  <Check size={10} className="text-blue-600 stroke-[3]" />
                                </div>
                              </div>

                              {/* Face ID row */}
                              <div className="flex items-center gap-1.5 justify-center py-1 cursor-pointer">
                                <span className="text-[10px] font-extrabold text-[#132a82]">כניסה עם זיהוי פנים</span>
                                <div className="w-4 h-4 text-blue-600 flex items-center justify-center">
                                  <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 stroke-current stroke-[2.5]">
                                    <path d="M5 3h4a2 2 0 0 0 2-2V1M5 21h4a2 2 0 0 1 2 2v1M19 3h-4a2 2 0 0 1-2-2V1M19 21h-4a2 2 0 0 0-2 2v1M8 11h2M14 11h2M9 16a5 5 0 0 0 6 0" />
                                  </svg>
                                </div>
                              </div>

                              {/* Submit button inside screen */}
                              <div className="pt-1.5">
                                <div className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-black text-xs rounded-2xl shadow-md text-center cursor-pointer transition-colors">
                                  שלחו לי קוד בסמס
                                </div>
                              </div>

                              {/* 3 action labels */}
                              <div className="flex justify-around items-center pt-2.5 border-t border-slate-200/50 mt-1">
                                <div className="flex flex-col items-center">
                                  <div className="w-4 h-4 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 text-[8px]">✉</div>
                                  <span className="text-[7px] font-bold text-slate-500 mt-0.5">שלחו במייל</span>
                                </div>
                                <div className="flex flex-col items-center">
                                  <div className="w-4 h-4 rounded-full bg-green-50 flex items-center justify-center text-green-600 text-[8px]">💬</div>
                                  <span className="text-[7px] font-bold text-slate-500 mt-0.5">שלחו בוואטסאפ</span>
                                </div>
                                <div className="flex flex-col items-center">
                                  <div className="w-4 h-4 rounded-full bg-orange-50 flex items-center justify-center text-orange-600 text-[8px]">🎙</div>
                                  <span className="text-[7px] font-bold text-slate-500 mt-0.5">הודעה קולית</span>
                                </div>
                              </div>

                            </div>

                            {/* Bottom bento grids */}
                            <div className="grid grid-cols-2 gap-2 mt-2 pt-2 border-t border-slate-200/50">
                              
                              {/* Bento Card 1: נסיעה לחו"ל */}
                              <div className="rounded-2xl bg-gradient-to-tr from-[#38bdf8] via-[#0284c7] to-[#0369a1] p-2 text-white text-right relative overflow-hidden flex flex-col justify-between h-[64px] shadow-sm">
                                <div className="flex justify-between items-start">
                                  <span className="text-[9px] font-black">נסיעה לחו&quot;ל</span>
                                  <span className="text-[9px]">✈</span>
                                </div>
                                <span className="text-[6px] font-medium leading-none opacity-90 block">כלל pay, טיפול רפואי אונליין או איתור מרפאה</span>
                              </div>

                              {/* Bento Card 2: אתם לא לבד */}
                              <div className="rounded-2xl bg-gradient-to-tr from-[#f43f5e] via-[#e11d48] to-[#9f1239] p-2 text-white text-right relative overflow-hidden flex flex-col justify-between h-[64px] shadow-sm">
                                <div className="flex justify-between items-start">
                                  <span className="text-[9px] font-black">אתם לא לבד</span>
                                  <span className="text-[9px]">❤️</span>
                                </div>
                                <span className="text-[6px] font-medium leading-none opacity-90 block">מרכז החוסן של כלל</span>
                              </div>

                            </div>

                          </div>
                        </div>
                      )}

                      <input 
                        type="file" 
                        ref={insuranceCard5InputRef} 
                        onChange={(e) => {
                          if (e.target.files && e.target.files[0]) {
                            handleInsuranceImageUpload(5, e.target.files[0]);
                          }
                        }} 
                        accept="image/*" 
                        className="hidden" 
                      />

                      <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md text-white text-xs font-semibold px-2.5 py-1.5 rounded-full opacity-0 group-hover/card5:opacity-100 transition-opacity flex items-center gap-1 z-20">
                        <Upload size={12} />
                        <span>החלף מסך</span>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </section>

            {/* SECTION 10: COMMON ACTIONS "פעולות נפוצות" - Matches Image 9 */}
            <section className="py-16 md:py-24 bg-[#f8fafc] border-b border-slate-100">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <h3 className="text-3xl md:text-4xl font-black text-[#132a82] mb-16 text-center">
                  פעולות נפוצות
                </h3>

                {/* Grid of 2 columns */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
                  
                  {/* Card 1: איתורנים */}
                  <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-4 mb-6 border-b border-slate-100 pb-4">
                      <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                        <MapPin size={24} />
                      </div>
                      <h4 className="text-xl font-black text-slate-800">איתורנים</h4>
                    </div>
                    <ul className="space-y-4 text-right">
                      <li>
                        <button onClick={() => alert('מחפש טפסים...')} className="text-blue-600 hover:text-blue-800 font-extrabold text-base flex items-center gap-1.5 justify-start w-full">
                          <span>‹</span>
                          <span>איתור טפסים</span>
                        </button>
                      </li>
                      <li>
                        <button onClick={() => alert('מחפש תנאי פוליסה...')} className="text-blue-600 hover:text-blue-800 font-extrabold text-base flex items-center gap-1.5 justify-start w-full">
                          <span>‹</span>
                          <span>איתור תנאי פוליסה</span>
                        </button>
                      </li>
                    </ul>
                  </div>

                  {/* Card 2: מרכז מידע */}
                  <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-4 mb-6 border-b border-slate-100 pb-4">
                      <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                        <HelpCircle size={24} />
                      </div>
                      <h4 className="text-xl font-black text-slate-800">מרכז מידע</h4>
                    </div>
                    <ul className="space-y-4 text-right">
                      <li>
                        <button onClick={() => alert('נפתח מדריך ביטוח דירה')} className="text-blue-600 hover:text-blue-800 font-extrabold text-base flex items-center gap-1.5 justify-start w-full">
                          <span>‹</span>
                          <span>ביטוח דירה</span>
                        </button>
                      </li>
                      <li>
                        <button onClick={() => alert('נפתח מדריך ביטוח חיים')} className="text-blue-600 hover:text-blue-800 font-extrabold text-base flex items-center gap-1.5 justify-start w-full">
                          <span>‹</span>
                          <span>ביטוח חיים</span>
                        </button>
                      </li>
                    </ul>
                  </div>

                </div>

              </div>
            </section>

            {/* SECTION 11: ARTICLES "כתבות בנושא ביטוח משכנתא" - Matches Image 10 & 11 */}
            <section className="py-16 md:py-24 bg-[#ffffff]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <h3 className="text-3xl md:text-4xl font-black text-[#132a82] mb-16 text-center">
                  כתבות בנושא ביטוח משכנתא
                </h3>

                {/* Grid of 4 article cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  
                  {/* Article 1 */}
                  <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-lg transition-all duration-300">
                    <div className="p-6 space-y-4">
                      <span className="text-xs font-black text-blue-600 uppercase tracking-wider">ביטוח דירה</span>
                      <h4 className="text-xl font-black text-slate-950 leading-snug">
                        כלל ראשון לבית בטוח – ביטוח דירה לראש שקט
                      </h4>
                      <p className="text-slate-500 text-sm leading-relaxed font-semibold">
                        בכלל ביטוח ופיננסים צועדים ברוח הזמן ומתאימים את ביטוח הדירה גם לדרישות הצרכנים וגם למציאות המשתנה. היכנסו לכתבה המציגה מה הפוליסה מציעה.
                      </p>
                    </div>
                    <div className="p-6 pt-0 border-t border-slate-50">
                      <button onClick={() => alert('פתיחת כתבה: ביטוח דירה לראש שקט')} className="text-blue-600 hover:text-blue-800 font-extrabold text-sm flex items-center gap-1.5">
                        <span>למידע נוסף</span>
                        <span>›</span>
                      </button>
                    </div>
                  </div>

                  {/* Article 2 */}
                  <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-lg transition-all duration-300">
                    <div className="p-6 space-y-4">
                      <span className="text-xs font-black text-blue-600 uppercase tracking-wider">מדריכים</span>
                      <h4 className="text-xl font-black text-slate-950 leading-snug">
                        ביטוח דירה - כל מה שכדאי לדעת
                      </h4>
                      <p className="text-slate-500 text-sm leading-relaxed font-semibold">
                        לפניכם מדריך קצר שיסביר לכם מדוע לא כדאי לקחת סיכונים מיותרים ומדוע כדאי לעשות ביטוח דירה שיעניק לכם שקט נפשי.
                      </p>
                    </div>
                    <div className="p-6 pt-0 border-t border-slate-50">
                      <button onClick={() => alert('פתיחת כתבה: ביטוח דירה - כל מה שכדאי לדעת')} className="text-blue-600 hover:text-blue-800 font-extrabold text-sm flex items-center gap-1.5">
                        <span>למידע נוסף</span>
                        <span>›</span>
                      </button>
                    </div>
                  </div>

                  {/* Article 3 */}
                  <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-lg transition-all duration-300">
                    <div className="p-6 space-y-4">
                      <span className="text-xs font-black text-blue-600 uppercase tracking-wider">ביטוח חיים</span>
                      <h4 className="text-xl font-black text-slate-950 leading-snug">
                        מה חשוב לדעת בטרם רכישת ביטוח חיים
                      </h4>
                      <p className="text-slate-500 text-sm leading-relaxed font-semibold">
                        ביטוח חיים הוא הדרך שלנו להבטיח שגם אם יקרה לנו הנורא מכל, בני משפחתנו לא יאלצו להתמודד בנוסף גם עם אסון כלכלי. מה חשוב לדעת לפני שתרכשו ביטוח חיים.
                      </p>
                    </div>
                    <div className="p-6 pt-0 border-t border-slate-50">
                      <button onClick={() => alert('פתיחת כתבה: מה חשוב לדעת בטרם רכישת ביטוח חיים')} className="text-blue-600 hover:text-blue-800 font-extrabold text-sm flex items-center gap-1.5">
                        <span>למידע נוסף</span>
                        <span>›</span>
                      </button>
                    </div>
                  </div>

                  {/* Article 4 */}
                  <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-lg transition-all duration-300">
                    <div className="p-6 space-y-4">
                      <span className="text-xs font-black text-blue-600 uppercase tracking-wider">מדריכים</span>
                      <h4 className="text-xl font-black text-slate-950 leading-snug">
                        סדר בביטוחים: ביטוחי הדירות שחשוב להכיר
                      </h4>
                      <p className="text-slate-500 text-sm leading-relaxed font-semibold">
                        לאורך השנים אנו צוברים עוד רכוש ומשקיעים את ממוננו בבית. בשל כך נהיה מעוניינים להיות מכוסים כלכלית מפני כל פגיעה במבנה או בתכולה. היכנסו לכתבה על ביטוחי הדירה.
                      </p>
                    </div>
                    <div className="p-6 pt-0 border-t border-slate-50">
                      <button onClick={() => alert('פתיחת כתבה: ביטוחי הדירות שחשוב להכיר')} className="text-blue-600 hover:text-blue-800 font-extrabold text-sm flex items-center gap-1.5">
                        <span>למידע נוסף</span>
                        <span>›</span>
                      </button>
                    </div>
                  </div>

                </div>

                <div className="text-center mt-12">
                  <button 
                    onClick={() => alert('מציג כתבות נוספות...')}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-black text-base px-10 py-3.5 rounded-full shadow-sm hover:shadow transition-all cursor-pointer"
                  >
                    הצג עוד כתבות
                  </button>
                </div>

              </div>
            </section>

            {/* SECTION 12: ACCORDION FAQ - Matches Image 12 */}
            <section className="py-16 md:py-24 bg-slate-50 border-t border-b border-slate-100">
              <div className="max-w-4xl mx-auto px-4 sm:px-6">
                
                <h3 className="text-3xl md:text-4xl font-black text-[#132a82] mb-12 text-center">
                  שאלות ותשובות בנושא ביטוח משכנתא
                </h3>

                {/* FAQ List */}
                <div className="space-y-4 text-right">
                  {[
                    {
                      id: 1,
                      q: "מה כולל ביטוח דירה לבעלי משכנתא?",
                      a: "ביטוח דירה למשכנתא כולל כיסוי למבנה הדירה בלבד (ללא תכולה). הכיסוי מיועד להגן על ערך הנכס המשועבד לבנק מפני נזקי טבע, אש, פיצוצים, נזקי מים ועוד, על מנת להבטיח שהבטוחה של הבנק תישאר תקינה ובעלת ערך."
                    },
                    {
                      id: 2,
                      q: "האם חובה לרכוש ביטוח משכנתא?",
                      a: "כן, מרבית הבנקים בישראל מחייבים את הלווים לרכוש פוליסת ביטוח משכנתא (הכוללת ביטוח חיים וביטוח מבנה) כתנאי הכרחי לקבלת ההלוואה, וזאת על מנת להגן על כספי ההלוואה במקרה של מוות או נזק חמור לנכס."
                    },
                    {
                      id: 3,
                      q: "האם ניתן להעביר את ביטוח המשכנתא מסוכנות הבנק לכלל ביטוח ופיננסים?",
                      a: "בהחלט כן! זכותו המלאה של כל לווה לבחור היכן לרכוש את ביטוח המשכנתא. מעבר לכלל ביטוח ופיננסים עשוי לחסוך לכם אלפי שקלים לאורך השנים, לשפר את תנאי הפוליסה ולהעניק לכם מענה מקצועי ואיכותי בהרבה."
                    },
                    {
                      id: 4,
                      q: "כיצד נקבעת עלות ביטוח מבנה למשכנתא?",
                      a: "עלות ביטוח מבנה נקבעת בהתאם לשווי המבנה לצורך שחזור (ערך כינון) כפי שנקבע על ידי שמאי הבנק, וכן לפי מאפייני הדירה (שנת בנייה, חומרים, קומה, קיום אמצעי מיגון ועוד)."
                    },
                    {
                      id: 5,
                      q: "מה ההבדל בין ביטוח חיים למשכנתא לבין ביטוח מבנה למשכנתא?",
                      a: "ביטוח חיים למשכנתא מיועד לפרוע את יתרת המשכנתא לבנק במקרה של פטירת אחד הלווים כדי למנוע נטל כלכלי מהמשפחה, ואילו ביטוח מבנה מיועד לכיסוי נזקים פיזיים למבנה הדירה עצמו."
                    }
                  ].map((item) => (
                    <div 
                      key={item.id}
                      className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm hover:shadow transition-all duration-200"
                    >
                      <button
                        onClick={() => setExpandedInsuranceFaq(expandedInsuranceFaq === item.id ? null : item.id)}
                        className="w-full flex items-center justify-between p-5 text-right font-black text-slate-800 hover:text-blue-800 transition-colors cursor-pointer"
                      >
                        <span className="text-base md:text-lg">{item.q}</span>
                        <span className="text-blue-600 mr-4 shrink-0">
                          {expandedInsuranceFaq === item.id ? (
                            <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center">
                              <ChevronUp size={20} />
                            </div>
                          ) : (
                            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">
                              <ChevronDown size={20} />
                            </div>
                          )}
                        </span>
                      </button>
                      
                      {expandedInsuranceFaq === item.id && (
                        <div className="px-5 pb-5 pt-1 text-base text-slate-600 leading-relaxed border-t border-slate-50 bg-slate-50/50 animate-in fade-in slide-in-from-top-2 duration-200 font-semibold">
                          {item.a}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

              </div>
            </section>

            {/* DETAILED FOOTNOTES & REGULATORY DISCLAIMERS SECTION - Matches Image 12 Bottom */}
            <section className="py-12 bg-[#ffffff] border-t border-slate-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <div className="bg-[#f8fafc]/50 rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-4 text-xs text-slate-500 leading-relaxed text-right font-medium">
                  
                  <div className="flex items-start space-x-2 space-x-reverse mb-4">
                    <Info size={16} className="text-blue-600 shrink-0 mt-0.5" />
                    <p className="font-extrabold text-slate-700 text-sm">הבהרות משפטיות וגילוי נאות:</p>
                  </div>

                  <div className="space-y-3.5 divide-y divide-slate-200/60">
                    <p className="pt-2">
                      *מתעריף הספר בשנה הראשונה (לא כולל תוספות).
                    </p>
                    <p className="pt-2">
                      **ממועד תחילת הביטוח בחודש ההצטרפות לביטוח, וכן בגין החודש העוקב לחודש ההצטרפות לביטוח.
                    </p>
                    <p className="pt-2">
                      ***כלל חברה לביטוח בע&quot;מ.
                    </p>
                    <p className="pt-2">
                      ****סכום הביטוח המתקבל מפוליסת ביטוח חיים למשכנתא מיועד לכסות את יתרת הלוואת המשכנתא, והוא מתעדכן בהתאם לתנאי ההלוואה והמשכנתא, והוא מתעדכן ברובו בגין סכומי הביטוח נכון למועד מות המבוטח, בהתאם לתנאי הפוליסה, כשהוא צמוד למדד או סכום יתרת ההלוואה בספרי הבנק במועד קרות הביטוח (בתוספת סכום הפיגור וריבית הפיגורים בגינה, עבור תקופה שלא תעלה על 12 חודשים וכן עמלת הפירעון המוקדם בגין סילוק ההלוואה טרם סיומה, ככל ששאלה טרם סולקה, הכל כפי שייקבע על ידי הבנק).
                    </p>
                    <p className="pt-2">
                      *****הטבות מס בגין תשלום פרמיות במסגרת ביטוח חיים, למקרה מוות אגב משכנתא, בדומה להטבה שקיימת בגין תשלומים בפוליסת ביטוח חיים באופן כללי. מדובר בהטבה דרך סעיף 45א לפקודת מס הכנסה.
                    </p>
                    <p className="pt-2">
                      לצד פוליסת ביטוח החיים ניתן לשקול עריכת ביטוח חיים פרטי. פוליסת ביטוח המבנה אינה מקנה כיסוי ביטוחי למקרה של נזק לרכוש ושעבוד ורצוי לשקול לרכוש פוליסת דירה הכוללת כיסוי לרכוש לצד הרחבות אפשריות נוספות.
                    </p>
                    <p className="pt-2 font-bold text-slate-600">
                      עמוד זה מיועד לשמש כחומר רקע בלבד, ואינו משקף בהכרח את עמדתה של איזו מהחברות מקבוצת כלל ביטוח ופיננסים. קבוצת כלל ביטוח ופיננסים (או מי מטעמה) ו/או מי מטעמה בכל צורה שהיא לא יהיו אחראים בכל צורה שהיא לנזק ו/או הפסד ישיר או עקיף שיגרם משימוש במידע במסמך זה (כולו או חלקו), אם ייגרם, וכן אינם יכולים לערוב או להיות אחראים למהימנות המידע המפורט בעמוד זה. המידע המובא בדוח זה מבוסס על מידע פומבי וציבורי גלוי וכן על מקורות מידע הנחשבים כאמינים. מטבע הדברים, נתונים הכלולים במסמך זה צפויים להשתנות.
                    </p>
                    <p className="pt-2 font-bold text-slate-600">
                      עמוד זה אינו מהווה יעוץ, המלצה או חוות דעת באשר לכדאיות השקעה או חיסכון בכל מוצר, ואינו יכול להוות תחליף לייעוץ אישי המותאם לנתוניו, צרכיו ומטרותיו של כל אדם. האמור במסמך זה אינו מהווה ייעוץ מס ו/או ייעוץ מכל סוג שהוא.
                    </p>
                  </div>

                </div>

              </div>
            </section>

          </div>
        ) : activeTab === 'חיסכון ופיננסים' ? (
          /* SAVINGS AND FINANCE PAGE - BRAND NEW FULL PAGE */
          <div className="animate-in fade-in duration-500">
            {/* HERO SECTION - Matches User's Screenshot Exactly */}
            <section className="relative overflow-hidden bg-gradient-to-r from-[#94c3f5] via-[#add1fc] to-[#5993da] py-12 md:py-16 lg:py-20 border-b border-slate-100 min-h-[520px] flex items-center">
              
              {/* Subtle background graphics - Rising arrow SVG */}
              <div className="absolute inset-0 pointer-events-none opacity-40">
                <svg className="w-full h-full text-white/25" viewBox="0 0 1000 500" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M 50,450 C 150,420 250,300 450,220 C 650,140 850,110 950,50" stroke="currentColor" strokeWidth="8" strokeLinecap="round" strokeDasharray="16 12" />
                  <path d="M 950,50 L 900,50 M 950,50 L 950,100" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
                </svg>
              </div>

              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                  
                  {/* Right side: Texts & Breadcrumb (First in RTL grid flow) */}
                  <div className="lg:col-span-7 space-y-6 text-right relative">
                    
                    {/* Breadcrumb */}
                    <nav className="flex items-center space-x-1.5 space-x-reverse text-sm text-blue-950 font-bold mb-4 justify-start">
                      <span className="hover:underline cursor-pointer transition-colors" onClick={() => { setActiveTab('הלוואות ומשכנתאות'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>דף הבית</span>
                      <span className="text-blue-900/40">‹</span>
                      <span className="hover:underline cursor-pointer transition-colors" onClick={() => { setActiveTab('חיסכון ופיננסים'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>ביטוח מנהלים וחיסכון</span>
                      <span className="text-blue-900/40">‹</span>
                      <span className="font-bold text-[#10245a]">חיסכון פיננסי לעתיד</span>
                    </nav>

                    {/* Main Title - Matches "פוליסת חיסכון פיננסי לעתיד" */}
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#132a82] tracking-tight leading-tight">
                      פוליסת חיסכון פיננסי לעתיד
                    </h1>

                    {/* Subtitle - Matches "פתרון פיננסי חכם, המשלב..." */}
                    <h2 className="text-2xl md:text-3xl font-extrabold text-[#1a3b8b] leading-snug tracking-tight">
                      פתרון פיננסי חכם, המשלב מבחר מסלולי השקעה, גמישות ונזילות מלאים
                    </h2>

                    {/* Description Paragraph */}
                    <p className="text-lg md:text-xl text-slate-800 font-medium leading-relaxed pt-4">
                      פוליסת חיסכון פיננסי לעתיד מהווה אפיק חיסכון לכל מטרה, באמצעות הפקדה חד פעמית ו/או חודשית, מבחר מסלולי השקעה בהתאם לצרכים שלכם, נזילות מלאה בכל עת ויתרונות מול מכשירי השקעה אחרים.
                    </p>

                    {/* Standalone Horizontal Callout Card - No Overlapping Circle */}
                    <div className="pt-6 hidden lg:flex">
                      <div className="bg-white/95 backdrop-blur-sm border-r-4 border-blue-600 px-6 py-4 rounded-l-2xl shadow-sm flex items-center justify-between gap-8 text-right w-full max-w-2xl border border-slate-100">
                        <div className="space-y-1">
                          <p className="text-lg font-black text-[#132a82]">להצטרפות דיגיטלית מהירה</p>
                          <p className="text-slate-500 text-xs font-semibold">הצטרפו לפוליסת החיסכון הפיננסי במספר צעדים קלים</p>
                        </div>
                        <button 
                          onClick={() => handleOpenContactWithProduct('חיסכון פיננסי לעתיד')}
                          className="bg-blue-600 hover:bg-[#132a82] active:scale-95 text-white font-black px-6 py-3 rounded-full transition-all duration-200 text-sm shadow-md cursor-pointer shrink-0"
                        >
                          לחצו כאן
                        </button>
                      </div>
                    </div>

                  </div>

                  {/* Left side: Spokesperson overlapping 3D bars and SVG charts */}
                  <div className="lg:col-span-5 flex justify-center relative min-h-[380px]">
                    
                    {/* Interactive drag-drop cover for Savings Hero Image */}
                    <div 
                      className="relative w-full max-w-md md:max-w-lg lg:max-w-none cursor-pointer group/savingshero"
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => {
                        e.preventDefault();
                        handleActionWithAdminCheck(() => {
                          if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                            handleSavingsImageUpload(e.dataTransfer.files[0]);
                          }
                        });
                      }}
                      onClick={() => handleActionWithAdminCheck(() => savingsFileInputRef.current?.click())}
                      title="לחץ להחלפת תמונה או גרור קובץ לכאן"
                    >
                      {/* 3D Pillars Glass Columns - Rendered in HTML/CSS representing financial growth bars */}
                      <div className="absolute inset-x-0 bottom-0 top-12 flex justify-around items-end px-4 z-0 pointer-events-none">
                        <div className="h-40 w-12 bg-gradient-to-t from-[#2a77d5] to-[#7cb2f4]/80 rounded-t-2xl shadow-lg border-t border-white/30 transform hover:-translate-y-2 transition-transform duration-500" />
                        <div className="h-60 w-12 bg-gradient-to-t from-[#1b5cb1] to-[#519cf2]/85 rounded-t-2xl shadow-lg border-t border-white/30 transform hover:-translate-y-2 transition-transform duration-500 delay-75" />
                        <div className="h-72 w-12 bg-gradient-to-t from-[#134091] to-[#3f87df]/90 rounded-t-2xl shadow-lg border-t border-white/30 transform hover:-translate-y-2 transition-transform duration-500 delay-150" />
                        <div className="h-48 w-12 bg-gradient-to-t from-[#397ece]/40 to-[#8ec6ff]/30 rounded-t-2xl shadow-lg border-t border-white/10" />
                      </div>

                      {/* The Spokesperson Image - Blended perfectly onto gradient with mix-blend-multiply */}
                      <img 
                        src={currentSavingsHeroImage} 
                        alt="חיסכון פיננסי כלל ביטוח" 
                        className="w-full h-auto max-h-[440px] object-contain relative z-10 transition-transform duration-300 hover:scale-[1.01] mix-blend-multiply"
                        referrerPolicy="no-referrer"
                      />

                      <input 
                        type="file" 
                        ref={savingsFileInputRef} 
                        onChange={handleSavingsFileChange} 
                        accept="image/*" 
                        className="hidden" 
                      />

                      {/* Edit Hover Badge for Spokesperson */}
                      <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md text-white text-xs font-semibold px-2.5 py-1.5 rounded-full opacity-0 group-hover/savingshero:opacity-100 transition-opacity flex items-center gap-1 z-20">
                        <Upload size={12} />
                        <span>גרור או לחץ להחלפת תמונה</span>
                      </div>
                    </div>

                  </div>

                </div>
              </div>

              {/* Mobile Only: Floating Badge */}
              <div className="lg:hidden flex flex-col items-center justify-center bg-white border border-slate-100 rounded-3xl p-6 mx-4 mt-8 shadow-lg text-center relative z-10">
                <p className="text-xl font-black text-[#1a3b8b] mb-3">להצטרפות דיגיטלית</p>
                <button 
                  onClick={() => handleOpenContactWithProduct('חיסכון פיננסי לעתיד')}
                  className="bg-[#132a82] hover:bg-[#1a3b8b] text-white font-bold px-8 py-3 rounded-full text-base shadow-md cursor-pointer"
                >
                  לחצו כאן
                </button>
              </div>

            </section>

            {/* SECTION 2: DIVERSE INVESTMENT TRACKS - High Fidelity Interactive Tab Component */}
            <section className="py-16 md:py-24 bg-[#ffffff] relative overflow-hidden border-b border-slate-100">
              {/* Soft visual background blob */}
              <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-gradient-to-br from-[#7cb2f4]/15 via-blue-50/5 to-transparent rounded-full blur-[100px] pointer-events-none" />

              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                
                {/* Section Header */}
                <div className="text-center mb-12">
                  <h3 className="text-3xl md:text-4xl lg:text-[40px] font-black text-[#132a82] tracking-tight leading-tight">
                    מסלולי השקעה מגוונים בפוליסה
                  </h3>
                  <p className="text-slate-500 font-semibold text-base md:text-lg mt-3 max-w-2xl mx-auto">
                    באפשרותכם לבחור במסלול אחד או לשלב בין מספר מסלולים בהתאם להעדפות ההשקעה ורמת הסיכון המתאימה לכם. המעבר חופשי וללא אירוע מס!
                  </p>
                </div>

                {/* Tabs Selector Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl mx-auto mb-10">
                  {[
                    { id: 'general', name: 'כלל כללי', desc: 'מסלול הדגל המאוזן' },
                    { id: 'equity', name: 'כלל מניות', desc: 'פוטנציאל תשואה גבוה' },
                    { id: 'bonds', name: 'כלל אג"ח', desc: 'תנודתיות נמוכה' },
                    { id: 'kosher', name: 'כלל מסלול כשר', desc: 'בפיקוח הלכתי מלא' }
                  ].map((track) => (
                    <button
                      key={track.id}
                      onClick={() => setSavingsActiveTrack(track.id)}
                      className={`p-4 rounded-2xl border text-center transition-all cursor-pointer ${
                        savingsActiveTrack === track.id
                          ? 'border-[#132a82] bg-gradient-to-br from-blue-50 to-white shadow-md text-[#132a82]'
                          : 'border-slate-100 hover:border-slate-300 bg-white text-slate-700'
                      }`}
                    >
                      <p className="font-black text-base md:text-lg">{track.name}</p>
                      <p className="text-xs text-slate-400 mt-1 font-bold">{track.desc}</p>
                    </button>
                  ))}
                </div>

                {/* Track Details Card */}
                <div className="max-w-4xl mx-auto bg-slate-50 border border-slate-100 rounded-3xl p-8 shadow-sm">
                  {savingsActiveTrack === 'general' && (
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center text-right animate-in fade-in duration-200">
                      <div className="md:col-span-8 space-y-4">
                        <span className="bg-blue-100 text-blue-800 text-xs font-black px-3 py-1 rounded-full uppercase tracking-wide">מסלול דגל</span>
                        <h4 className="text-2xl font-black text-slate-900">מסלול כלל כללי (מסלול 1)</h4>
                        <p className="text-slate-600 text-[15px] leading-relaxed font-semibold">
                          השקעה במגוון רחב של אפיקים הכוללים מניות בשוק המקומי והבינלאומי, איגרות חוב ממשלתיות וקונצרניות, וכן השקעה בנכסים לא סחירים (כגון נדל&quot;ן מניב וקרנות פרטיות) המעניקים יציבות ומפחיתים תנודתיות.
                        </p>
                        <div className="flex flex-wrap gap-4 text-sm font-extrabold text-[#132a82] pt-2">
                          <span>● דמי ניהול ממוצעים: הוגנים ותחרותיים</span>
                          <span>● רמת סיכון: בינונית</span>
                        </div>
                      </div>
                      <div className="md:col-span-4 bg-white rounded-2xl p-6 border border-slate-100 shadow-inner flex flex-col justify-center items-center text-center">
                        <p className="text-slate-400 text-xs font-black uppercase tracking-wider mb-2">מדיניות השקעה</p>
                        <span className="text-4xl font-black text-blue-600">30-40%</span>
                        <span className="text-sm font-black text-slate-700 mt-2">חשיפה ממוצעת למניות</span>
                      </div>
                    </div>
                  )}

                  {savingsActiveTrack === 'equity' && (
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center text-right animate-in fade-in duration-200">
                      <div className="md:col-span-8 space-y-4">
                        <span className="bg-red-50 text-red-700 text-xs font-black px-3 py-1 rounded-full uppercase tracking-wide">פוטנציאל גבוה</span>
                        <h4 className="text-2xl font-black text-slate-900">מסלול כלל מניות (מסלול 2)</h4>
                        <p className="text-slate-600 text-[15px] leading-relaxed font-semibold">
                          מסלול המתאים לחוסכים לטווח בינוני-ארוך המעוניינים למקסם את פוטנציאל התשואה. נכסי הפוליסה יושקעו בעיקר במניות בארץ ובחו&quot;ל, תוך פיזור רחב בין ענפי תעשייה ומדינות שונות.
                        </p>
                        <div className="flex flex-wrap gap-4 text-sm font-extrabold text-[#132a82] pt-2">
                          <span>● דמי ניהול ממוצעים: הוגנים ותחרותיים</span>
                          <span>● רמת סיכון: גבוהה</span>
                        </div>
                      </div>
                      <div className="md:col-span-4 bg-white rounded-2xl p-6 border border-slate-100 shadow-inner flex flex-col justify-center items-center text-center">
                        <p className="text-slate-400 text-xs font-black uppercase tracking-wider mb-2">מדיניות השקעה</p>
                        <span className="text-4xl font-black text-red-600">75-100%</span>
                        <span className="text-sm font-black text-slate-700 mt-2">חשיפה למניות השוק</span>
                      </div>
                    </div>
                  )}

                  {savingsActiveTrack === 'bonds' && (
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center text-right animate-in fade-in duration-200">
                      <div className="md:col-span-8 space-y-4">
                        <span className="bg-green-100 text-green-800 text-xs font-black px-3 py-1 rounded-full uppercase tracking-wide">סולידי ומבוקר</span>
                        <h4 className="text-2xl font-black text-slate-900">מסלול כלל אג&quot;ח (מסלול 3)</h4>
                        <p className="text-slate-600 text-[15px] leading-relaxed font-semibold">
                          מתאים לחוסכים סולידיים המעוניינים לשמור על יציבות מקסימלית ותנודתיות נמוכה. רוב נכסי המסלול מושקעים באיגרות חוב ממשלתיות וקונצרניות מדורגות, תוך שמירה על רמת סיכון נמוכה ביותר.
                        </p>
                        <div className="flex flex-wrap gap-4 text-sm font-extrabold text-[#132a82] pt-2">
                          <span>● דמי ניהול ממוצעים: נמוכים במיוחד</span>
                          <span>● רמת סיכון: נמוכה</span>
                        </div>
                      </div>
                      <div className="md:col-span-4 bg-white rounded-2xl p-6 border border-slate-100 shadow-inner flex flex-col justify-center items-center text-center">
                        <p className="text-slate-400 text-xs font-black uppercase tracking-wider mb-2">מדיניות השקעה</p>
                        <span className="text-4xl font-black text-green-600">0-10%</span>
                        <span className="text-sm font-black text-slate-700 mt-2">חשיפה מינימלית למניות</span>
                      </div>
                    </div>
                  )}

                  {savingsActiveTrack === 'kosher' && (
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center text-right animate-in fade-in duration-200">
                      <div className="md:col-span-8 space-y-4">
                        <span className="bg-amber-100 text-amber-800 text-xs font-black px-3 py-1 rounded-full uppercase tracking-wide">פיקוח כשרות</span>
                        <h4 className="text-2xl font-black text-slate-900">מסלול כלל כשר (מסלול 4)</h4>
                        <p className="text-slate-600 text-[15px] leading-relaxed font-semibold">
                          מסלול השקעות המנוהל תחת פיקוח הדוק ומאושר של ועדות הכשרות ועל פי כללי ההלכה היהודית, תוך הימנעות מחילול שבת, ריבית שאינה על פי היתר עסקה והשקעות אסורות.
                        </p>
                        <div className="flex flex-wrap gap-4 text-sm font-extrabold text-[#132a82] pt-2">
                          <span>● דמי ניהול ממוצעים: הוגנים ותחרותיים</span>
                          <span>● רמת סיכון: בינונית</span>
                        </div>
                      </div>
                      <div className="md:col-span-4 bg-white rounded-2xl p-6 border border-slate-100 shadow-inner flex flex-col justify-center items-center text-center">
                        <p className="text-slate-400 text-xs font-black uppercase tracking-wider mb-2">אישור הלכתי</p>
                        <span className="text-4xl font-black text-amber-600">בד&quot;ץ</span>
                        <span className="text-sm font-black text-slate-700 mt-2">באישור ופיקוח הלכתי</span>
                      </div>
                    </div>
                  )}
                </div>

              </div>
            </section>

            {/* SECTION 3: QUICK ACTIONS & DOWNLOADS - Matches "טפסים ופעולות מהירות" */}
            <section className="py-16 bg-slate-50 border-b border-slate-100">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <div className="text-center mb-16">
                  <h3 className="text-3xl font-black text-[#132a82]">טפסים ופעולות מהירות</h3>
                  <p className="text-slate-500 font-semibold text-base mt-2">כל מה שצריך כדי לנהל את פוליסת החיסכון שלכם בקליק</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  
                  {/* Action 1: פדיון כספים */}
                  <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm text-center flex flex-col justify-between hover:shadow-md transition-shadow">
                    <div className="space-y-4">
                      <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto">
                        <FileText size={28} />
                      </div>
                      <h4 className="text-xl font-black text-slate-800">פדיון כספים מהפוליסה</h4>
                      <p className="text-slate-500 text-sm font-semibold leading-relaxed">
                        מעוניינים לפדות חלק מהכספים או את הפוליסה כולה? הורידו את טופס הבקשה הרשמי.
                      </p>
                    </div>
                    <button 
                      onClick={() => alert('מוריד טופס בקשת פדיון כספים רשמי של כלל')}
                      className="mt-6 inline-flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-extrabold text-sm px-6 py-3 rounded-full transition-colors cursor-pointer"
                    >
                      <Download size={16} />
                      <span>הורדת טופס פדיון</span>
                    </button>
                  </div>

                  {/* Action 2: שינוי מסלול */}
                  <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm text-center flex flex-col justify-between hover:shadow-md transition-shadow">
                    <div className="space-y-4">
                      <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto">
                        <RotateCw size={28} />
                      </div>
                      <h4 className="text-xl font-black text-slate-800">שינוי מסלול השקעה</h4>
                      <p className="text-slate-500 text-sm font-semibold leading-relaxed">
                        רוצים לבצע התאמות ולעבור למסלול אחר? מלאו את טופס בקשת שינוי מסלול בקלות.
                      </p>
                    </div>
                    <button 
                      onClick={() => alert('מוריד טופס בקשת שינוי מסלולי השקעה')}
                      className="mt-6 inline-flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-extrabold text-sm px-6 py-3 rounded-full transition-colors cursor-pointer"
                    >
                      <Download size={16} />
                      <span>הורדת טופס שינוי מסלול</span>
                    </button>
                  </div>

                  {/* Action 3: הפקדה נוספת */}
                  <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm text-center flex flex-col justify-between hover:shadow-md transition-shadow">
                    <div className="space-y-4">
                      <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto">
                        <Coins size={28} />
                      </div>
                      <h4 className="text-xl font-black text-slate-800">הפקדה נוספת לפוליסה</h4>
                      <p className="text-slate-500 text-sm font-semibold leading-relaxed">
                        רוצים להגדיל את החיסכון באמצעות הפקדה חד פעמית או חודשית? הורידו טופס בקשה.
                      </p>
                    </div>
                    <button 
                      onClick={() => alert('מוריד טופס בקשה לביצוע הפקדה נוספת')}
                      className="mt-6 inline-flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-extrabold text-sm px-6 py-3 rounded-full transition-colors cursor-pointer"
                    >
                      <Download size={16} />
                      <span>הורדת טופס הפקדה</span>
                    </button>
                  </div>

                </div>

              </div>
            </section>

            {/* LEAD CONTACT FORM */}
            <section className="py-16 bg-[#eef2fc]/50 border-t border-slate-100">
              <div className="max-w-4xl mx-auto px-4 text-center">
                <h3 className="text-2xl md:text-3xl font-black text-[#132a82] mb-4">
                  רוצים לשמוע עוד על פוליסת החיסכון הפיננסי שלנו?
                </h3>
                <p className="text-slate-600 mb-8 max-w-2xl mx-auto text-base">
                  השאירו פרטים קצרים ומומחה חיסכון ופיננסים מטעמנו יחזור אליכם בהקדם עם הצעה מותאמת אישית ללא כל התחייבות.
                </p>
                
                <button 
                  onClick={() => handleOpenContactWithProduct('חיסכון פיננסי לעתיד')}
                  className="bg-[#132a82] hover:bg-[#1a3b8b] text-white font-extrabold text-lg px-12 py-4 rounded-full shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5 duration-200"
                >
                  השאירו פרטים ליצירת קשר
                </button>
              </div>
            </section>
          </div>
        ) : activeTab === 'ביטוח אשראי' ? (
          /* CREDIT INSURANCE PAGE - HIGH FIDELITY EXACT COPY OF SCREENSHOTS */
          <div className="animate-in fade-in duration-500" id="credit-insurance-root">
            {/* HERO SECTION - Matches Image 1 */}
            <section className="relative overflow-hidden bg-gradient-to-r from-[#f0f4fa] to-[#ffffff] py-12 md:py-20 border-b border-slate-100 min-h-[500px] flex items-center">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                  
                  {/* Right side: Texts & Breadcrumb (RTL flow) */}
                  <div className="lg:col-span-7 space-y-6 text-right font-sans">
                    
                    {/* Breadcrumb - Matches Image 1 */}
                    <nav className="flex items-center space-x-1.5 space-x-reverse text-sm font-bold mb-4 justify-start">
                      <span className="text-slate-500 hover:text-blue-950 hover:underline cursor-pointer transition-colors" onClick={() => { setActiveTab('הלוואות ומשכנתאות'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>דף הבית</span>
                      <span className="text-slate-400">‹</span>
                      <span className="font-bold text-blue-700">ביטוח אשראי</span>
                    </nav>

                    {/* Portals category title above - Matches Image 1 */}
                    <p className="text-[#132a82] font-extrabold text-lg">פורטלים</p>

                    {/* Main Title - Matches Image 1 */}
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#132a82] tracking-tight leading-none pb-2">
                      כלל ביטוח אשראי
                    </h1>

                    {/* Subparagraphs - Matches Image 1 exactly */}
                    <div className="space-y-4 text-slate-700 text-base md:text-lg leading-relaxed font-semibold">
                      <p>
                        כלל ביטוח אשראי הינה החברה המובילה בתחום ביטוח סיכוני אשראי בישראל.
                      </p>
                      <p>
                        החברה פועלת משנת 1981 ומספקת למבוטחיה הגנה מפני חדלות פירעון והפסדים בגין אי תשלום או פיגורים בתשלומים מצד לקוחותיהם בארץ ובחו"ל.
                      </p>
                      <p>
                        בביטוח סיכוני סחר חוץ מעניקה החברה גם הגנה מפני סיכונים פוליטיים. באמצעות פוליסת ביטוח אשראי, מקטינים מבוטחי החברה את הסיכון להיווצרותם של חובות אבודים ומשפרים את יציבות חברתם, תוך העברת סיכוני האשראי לגוף מקצועי ומנוסה.
                      </p>
                    </div>

                  </div>

                  {/* Left Column: Logistics conceptual image - Matches Image 1 Exactly */}
                  <div className="lg:col-span-5 flex justify-center">
                    <div 
                      className="relative w-full max-w-md md:max-w-lg lg:max-w-none cursor-pointer overflow-hidden transition-all duration-300 rounded-3xl shadow-lg border border-slate-100 group/creditHero bg-white"
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => {
                        e.preventDefault();
                        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                          handleCreditImageUpload('hero', e.dataTransfer.files[0]);
                        }
                      }}
                      onClick={() => creditHeroInputRef.current?.click()}
                      title="לחץ להעלאת תמונה או גרור קובץ לכאן"
                    >
                      {/* Generated or customized Trade Logistics Image */}
                      <img 
                        src={currentCreditHeroImage} 
                        alt="כלל ביטוח אשראי" 
                        className="w-full h-auto object-contain transition-transform duration-300 hover:scale-[1.01]"
                        referrerPolicy="no-referrer"
                      />

                      <input 
                        type="file" 
                        ref={creditHeroInputRef} 
                        onChange={(e) => {
                          if (e.target.files && e.target.files[0]) {
                            handleCreditImageUpload('hero', e.target.files[0]);
                          }
                        }} 
                        accept="image/*" 
                        className="hidden" 
                      />

                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex flex-col justify-center items-center text-white opacity-0 group-hover/creditHero:opacity-100 transition-opacity duration-200">
                        <Upload size={32} className="mb-2" />
                        <span className="font-extrabold text-base">החלף תמונה או גרור לכאן</span>
                        {currentCreditHeroImage !== creditHeroDefaultImage && (
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              resetCreditImage('hero');
                            }}
                            className="mt-3 bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-4 py-1.5 rounded-full transition-colors"
                          >
                            אפס לתמונה המקורית
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </section>

            {/* TYPES OF CREDIT INSURANCE CARDS - Matches Image 2 & 3 */}
            <section className="py-16 md:py-24 bg-[#f8fafc]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Centered Heading - Matches Image 2 */}
                <h3 className="text-3xl md:text-4xl lg:text-[42px] font-black text-[#132a82] mb-16 text-center tracking-tight">
                  סוגי ביטוח אשראי
                </h3>

                {/* 3x2 Grid for 6 Credit Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {/* Card 1: ביטוח לסחורות ושירותים בשוק המקומי */}
                  <div className="bg-white rounded-3xl p-8 shadow-md border border-slate-100 flex flex-col justify-between items-center text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative group/card1">
                    <div className="space-y-6 flex flex-col items-center w-full">
                      {/* Icon */}
                      <div className="w-20 h-20 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shadow-sm relative overflow-hidden">
                        {creditCardImage1 ? (
                          <img src={creditCardImage1} alt="אייקון" className="w-full h-full object-cover" />
                        ) : (
                          <Shield size={38} className="text-blue-600" />
                        )}
                      </div>
                      
                      <h4 className="text-[22px] font-black text-slate-800 leading-tight">ביטוח לסחורות ושירותים בשוק המקומי</h4>
                      
                      <p className="text-slate-600 text-[15px] leading-relaxed px-1 font-medium min-h-[72px]">
                        מיועדת לחברות המעוניינות להגן על עסקאות שלהן בארץ מפני אי תשלום חובות, הפוליסה מבטחת עסקאות באשראי של עד שנה.
                      </p>
                    </div>

                    <div className="w-full mt-8 pt-6 border-t border-slate-100 flex flex-col items-center">
                      <p className="text-sm font-extrabold text-slate-400 mb-3">המוצרים שלנו:</p>
                      <button 
                        onClick={() => handleOpenContactWithProduct('ביטוח לסחורות ושירותים בשוק המקומי')}
                        className="inline-flex items-center space-x-2 space-x-reverse text-blue-600 hover:text-blue-800 font-extrabold text-base transition-all group/link cursor-pointer"
                      >
                        <span className="font-black transition-transform group-hover/link:-translate-x-1">‹</span>
                        <span>ביטוח אשראי לסחורות ושירותים בשוק המקומי</span>
                      </button>
                    </div>

                    {/* Upload hover tools for each card */}
                    <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md text-white text-[10px] font-semibold px-2 py-1 rounded-full opacity-0 group-hover/card1:opacity-100 transition-opacity flex items-center gap-1 cursor-pointer"
                         onClick={() => creditCard1InputRef.current?.click()}>
                      <Upload size={10} />
                      <span>החלף אייקון</span>
                    </div>
                    <input type="file" ref={creditCard1InputRef} onChange={(e) => { if (e.target.files && e.target.files[0]) { handleCreditImageUpload(1, e.target.files[0]); } }} accept="image/*" className="hidden" />
                  </div>

                  {/* Card 2: תוכניות ביטוח עילוי TOP UP */}
                  <div className="bg-white rounded-3xl p-8 shadow-md border border-slate-100 flex flex-col justify-between items-center text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative group/card2">
                    <div className="space-y-6 flex flex-col items-center w-full">
                      {/* Icon */}
                      <div className="w-20 h-20 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shadow-sm relative overflow-hidden">
                        {creditCardImage2 ? (
                          <img src={creditCardImage2} alt="אייקון" className="w-full h-full object-cover" />
                        ) : (
                          <Coins size={38} className="text-emerald-600" />
                        )}
                      </div>
                      
                      <h4 className="text-[22px] font-black text-slate-800 leading-tight">תוכניות ביטוח עילוי TOP UP</h4>
                      
                      <p className="text-slate-600 text-[15px] leading-relaxed px-1 font-medium min-h-[72px]">
                        הגדלת הכיסוי הביטוחי בשיעור של עד ל- 100% מתקרת האשראי הבסיסית, באמצעות רכישה של שכבת ביטוח נוספת (TOP UP COVER).
                      </p>
                    </div>

                    <div className="w-full mt-8 pt-6 border-t border-slate-100 flex flex-col items-center">
                      <p className="text-sm font-extrabold text-slate-400 mb-3">המוצרים שלנו:</p>
                      <button 
                        onClick={() => handleOpenContactWithProduct('תוכניות ביטוח עילוי TOP UP')}
                        className="inline-flex items-center space-x-2 space-x-reverse text-blue-600 hover:text-blue-800 font-extrabold text-base transition-all group/link cursor-pointer"
                      >
                        <span className="font-black transition-transform group-hover/link:-translate-x-1">‹</span>
                        <span>תוכניות ביטוח עילוי TOP UP</span>
                      </button>
                    </div>

                    <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md text-white text-[10px] font-semibold px-2 py-1 rounded-full opacity-0 group-hover/card2:opacity-100 transition-opacity flex items-center gap-1 cursor-pointer"
                         onClick={() => creditCard2InputRef.current?.click()}>
                      <Upload size={10} />
                      <span>החלף אייקון</span>
                    </div>
                    <input type="file" ref={creditCard2InputRef} onChange={(e) => { if (e.target.files && e.target.files[0]) { handleCreditImageUpload(2, e.target.files[0]); } }} accept="image/*" className="hidden" />
                  </div>

                  {/* Card 3: ביטוח סיכוני סחר חוץ */}
                  <div className="bg-white rounded-3xl p-8 shadow-md border border-slate-100 flex flex-col justify-between items-center text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative group/card3">
                    <div className="space-y-6 flex flex-col items-center w-full">
                      {/* Icon */}
                      <div className="w-20 h-20 rounded-2xl bg-pink-50 text-pink-600 flex items-center justify-center shadow-sm relative overflow-hidden">
                        {creditCardImage3 ? (
                          <img src={creditCardImage3} alt="אייקון" className="w-full h-full object-cover" />
                        ) : (
                          <Globe size={38} className="text-pink-600" />
                        )}
                      </div>
                      
                      <h4 className="text-[22px] font-black text-slate-800 leading-tight">ביטוח סיכוני סחר חוץ</h4>
                      
                      <p className="text-slate-600 text-[15px] leading-relaxed px-1 font-medium min-h-[72px]">
                        לחברות המעוניינות להגן על עסקאות האשראי שלהן בחו"ל מפני אי תשלום חובות ולהגדיל את פעילותן העסקית עם לקוחות קיימים וחדשים. מבטחת עסקאות באשראי של עד שנה.
                      </p>
                    </div>

                    <div className="w-full mt-8 pt-6 border-t border-slate-100 flex flex-col items-center">
                      <p className="text-sm font-extrabold text-slate-400 mb-3">המוצרים שלנו:</p>
                      <button 
                        onClick={() => handleOpenContactWithProduct('ביטוח סיכוני סחר חוץ')}
                        className="inline-flex items-center space-x-2 space-x-reverse text-blue-600 hover:text-blue-800 font-extrabold text-base transition-all group/link cursor-pointer"
                      >
                        <span className="font-black transition-transform group-hover/link:-translate-x-1">‹</span>
                        <span>ביטוח סיכוני סחר חוץ</span>
                      </button>
                    </div>

                    <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md text-white text-[10px] font-semibold px-2 py-1 rounded-full opacity-0 group-hover/card3:opacity-100 transition-opacity flex items-center gap-1 cursor-pointer"
                         onClick={() => creditCard3InputRef.current?.click()}>
                      <Upload size={10} />
                      <span>החלף אייקון</span>
                    </div>
                    <input type="file" ref={creditCard3InputRef} onChange={(e) => { if (e.target.files && e.target.files[0]) { handleCreditImageUpload(3, e.target.files[0]); } }} accept="image/*" className="hidden" />
                  </div>

                  {/* Card 4: ביטוח הזמנות */}
                  <div className="bg-white rounded-3xl p-8 shadow-md border border-slate-100 flex flex-col justify-between items-center text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative group/card4">
                    <div className="space-y-6 flex flex-col items-center w-full">
                      {/* Icon */}
                      <div className="w-20 h-20 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shadow-sm relative overflow-hidden">
                        {creditCardImage4 ? (
                          <img src={creditCardImage4} alt="אייקון" className="w-full h-full object-cover" />
                        ) : (
                          <ShoppingCart size={38} className="text-amber-600" />
                        )}
                      </div>
                      
                      <h4 className="text-[22px] font-black text-slate-800 leading-tight">ביטוח הזמנות</h4>
                      
                      <p className="text-slate-600 text-[15px] leading-relaxed px-1 font-medium min-h-[72px]">
                        מוצר משלים לביטוח אשראי, ביטוח ממועד קבלת ההזמנה מהלקוח ועד למועד התשלום, הגנה מפני חדלות פירעון או אירוע פוליטי טרם הוצאת המשלוח.
                      </p>
                    </div>

                    <div className="w-full mt-8 pt-6 border-t border-slate-100 flex flex-col items-center">
                      <p className="text-sm font-extrabold text-slate-400 mb-3">המוצרים שלנו:</p>
                      <button 
                        onClick={() => handleOpenContactWithProduct('ביטוח הזמנות')}
                        className="inline-flex items-center space-x-2 space-x-reverse text-blue-600 hover:text-blue-800 font-extrabold text-base transition-all group/link cursor-pointer"
                      >
                        <span className="font-black transition-transform group-hover/link:-translate-x-1">‹</span>
                        <span>ביטוח הזמנות</span>
                      </button>
                    </div>

                    <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md text-white text-[10px] font-semibold px-2 py-1 rounded-full opacity-0 group-hover/card4:opacity-100 transition-opacity flex items-center gap-1 cursor-pointer"
                         onClick={() => creditCard4InputRef.current?.click()}>
                      <Upload size={10} />
                      <span>החלף אייקון</span>
                    </div>
                    <input type="file" ref={creditCard4InputRef} onChange={(e) => { if (e.target.files && e.target.files[0]) { handleCreditImageUpload(4, e.target.files[0]); } }} accept="image/*" className="hidden" />
                  </div>

                  {/* Card 5: הרחבת מקורות מימון */}
                  <div className="bg-white rounded-3xl p-8 shadow-md border border-slate-100 flex flex-col justify-between items-center text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative group/card5">
                    <div className="space-y-6 flex flex-col items-center w-full">
                      {/* Icon */}
                      <div className="w-20 h-20 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center shadow-sm relative overflow-hidden">
                        {creditCardImage5 ? (
                          <img src={creditCardImage5} alt="אייקון" className="w-full h-full object-cover" />
                        ) : (
                          <Briefcase size={38} className="text-purple-600" />
                        )}
                      </div>
                      
                      <h4 className="text-[22px] font-black text-slate-800 leading-tight">הרחבת מקורות מימון</h4>
                      
                      <p className="text-slate-600 text-[15px] leading-relaxed px-1 font-medium min-h-[72px]">
                        מאפשרת לך לגוון ולהרחיב את מסגרת האשראי של חברתך במערכת הבנקאית ובגופים חוץ בנקאיים, הרחבת פעילות ותמיכה בצמיחת העסק.
                      </p>
                    </div>

                    <div className="w-full mt-8 pt-6 border-t border-slate-100 flex flex-col items-center">
                      <p className="text-sm font-extrabold text-slate-400 mb-3">המוצרים שלנו:</p>
                      <button 
                        onClick={() => handleOpenContactWithProduct('הרחבת מקורות מימון')}
                        className="inline-flex items-center space-x-2 space-x-reverse text-blue-600 hover:text-blue-800 font-extrabold text-base transition-all group/link cursor-pointer"
                      >
                        <span className="font-black transition-transform group-hover/link:-translate-x-1">‹</span>
                        <span>הרחבת מקורות מימון</span>
                      </button>
                    </div>

                    <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md text-white text-[10px] font-semibold px-2 py-1 rounded-full opacity-0 group-hover/card5:opacity-100 transition-opacity flex items-center gap-1 cursor-pointer"
                         onClick={() => creditCard5InputRef.current?.click()}>
                      <Upload size={10} />
                      <span>החלף אייקון</span>
                    </div>
                    <input type="file" ref={creditCard5InputRef} onChange={(e) => { if (e.target.files && e.target.files[0]) { handleCreditImageUpload(5, e.target.files[0]); } }} accept="image/*" className="hidden" />
                  </div>

                  {/* Card 6: ביטוח אשראי לטווח בינוני וארוך */}
                  <div className="bg-white rounded-3xl p-8 shadow-md border border-slate-100 flex flex-col justify-between items-center text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative group/card6">
                    <div className="space-y-6 flex flex-col items-center w-full">
                      {/* Icon */}
                      <div className="w-20 h-20 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center shadow-sm relative overflow-hidden">
                        {creditCardImage6 ? (
                          <img src={creditCardImage6} alt="אייקון" className="w-full h-full object-cover" />
                        ) : (
                          <Clock size={38} className="text-indigo-600" />
                        )}
                      </div>
                      
                      <h4 className="text-[22px] font-black text-slate-800 leading-tight">ביטוח אשראי לטווח בינוני וארוך</h4>
                      
                      <p className="text-slate-600 text-[15px] leading-relaxed px-1 font-medium min-h-[72px]">
                        פתרונות לעסקאות ופרויקטים הנמשכים מעל ועד ל- 5 שנים, עסקאות מכירה ושירותים או פרויקטים בכל התחומים, שיתוף פעולה עם המערכת הבנקאית.
                      </p>
                    </div>

                    <div className="w-full mt-8 pt-6 border-t border-slate-100 flex flex-col items-center">
                      <p className="text-sm font-extrabold text-slate-400 mb-3">המוצרים שלנו:</p>
                      <button 
                        onClick={() => handleOpenContactWithProduct('ביטוח אשראי לטווח בינוני וארוך')}
                        className="inline-flex items-center space-x-2 space-x-reverse text-blue-600 hover:text-blue-800 font-extrabold text-base transition-all group/link cursor-pointer"
                      >
                        <span className="font-black transition-transform group-hover/link:-translate-x-1">‹</span>
                        <span>ביטוח אשראי לטווח בינוני וארוך</span>
                      </button>
                    </div>

                    <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md text-white text-[10px] font-semibold px-2 py-1 rounded-full opacity-0 group-hover/card6:opacity-100 transition-opacity flex items-center gap-1 cursor-pointer"
                         onClick={() => creditCard6InputRef.current?.click()}>
                      <Upload size={10} />
                      <span>החלף אייקון</span>
                    </div>
                    <input type="file" ref={creditCard6InputRef} onChange={(e) => { if (e.target.files && e.target.files[0]) { handleCreditImageUpload(6, e.target.files[0]); } }} accept="image/*" className="hidden" />
                  </div>
                </div>

              </div>
            </section>

            {/* FOR YOUR SERVICE SECTION "לשירותך" - Matches Image 4 exactly */}
            <section className="py-20 md:py-28 bg-[#ffffff] border-t border-slate-100 font-sans">
              <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Centered Main Title */}
                <h3 className="text-3xl md:text-4xl lg:text-[42px] font-black text-[#132a82] mb-16 text-center tracking-tight">
                  לשירותך
                </h3>

                {/* 3 Tall Cards Aligned Side-by-Side (RTL) */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  
                  {/* Card 1: אתר לניהול פוליסה Online (Right in RTL flow) */}
                  <div className="bg-[#f4f7fc]/70 border border-slate-100/50 rounded-3xl p-8 shadow-sm flex flex-col justify-between min-h-[380px] text-right hover:shadow-md transition-shadow duration-300">
                    <div className="space-y-6">
                      <div className="w-16 h-16 rounded-2xl bg-blue-50 text-[#132a82] flex items-center justify-center shadow-xs">
                        <Globe size={32} />
                      </div>
                      
                      <h4 className="text-[25px] font-black text-slate-800 leading-tight">אתר לניהול פוליסה Online</h4>
                      
                      {/* Actions list */}
                      <div className="space-y-4 pt-2">
                        <button 
                          onClick={() => { setCreditPortalActiveTab('view_limits'); setIsCreditPortalOpen(true); }}
                          className="flex items-center space-x-2 space-x-reverse text-blue-700 hover:text-blue-900 font-bold text-base transition-colors w-full justify-start text-right group/srvlink"
                        >
                          <span className="font-extrabold text-blue-700 transition-transform group-hover/srvlink:-translate-x-1">‹</span>
                          <span>צפייה בתקרות האשראי המאושרות</span>
                        </button>

                        <button 
                          onClick={() => { setCreditPortalActiveTab('request_limit'); setIsCreditPortalOpen(true); }}
                          className="flex items-center space-x-2 space-x-reverse text-blue-700 hover:text-blue-900 font-bold text-base transition-colors w-full justify-start text-right group/srvlink"
                        >
                          <span className="font-extrabold text-blue-700 transition-transform group-hover/srvlink:-translate-x-1">‹</span>
                          <span>הזנה ועדכון בקשות אשראי</span>
                        </button>

                        <button 
                          onClick={() => { setCreditPortalActiveTab('invoice_copy'); setIsCreditPortalOpen(true); }}
                          className="flex items-center space-x-2 space-x-reverse text-blue-700 hover:text-blue-900 font-bold text-base transition-colors w-full justify-start text-right group/srvlink"
                        >
                          <span className="font-extrabold text-blue-700 transition-transform group-hover/srvlink:-translate-x-1">‹</span>
                          <span>הפקת העתק חשבון</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Card 2: שאלות ותשובות (Middle in RTL flow) */}
                  <div className="bg-[#f4f7fc]/70 border border-slate-100/50 rounded-3xl p-8 shadow-sm flex flex-col justify-between min-h-[380px] text-right hover:shadow-md transition-shadow duration-300">
                    <div className="space-y-6">
                      <div className="w-16 h-16 rounded-2xl bg-blue-50 text-[#132a82] flex items-center justify-center shadow-xs">
                        <HelpCircle size={32} />
                      </div>
                      
                      <h4 className="text-[25px] font-black text-slate-800 leading-tight">שאלות ותשובות</h4>
                      
                      <div className="space-y-4 pt-2">
                        <button 
                          onClick={() => setIsCreditFaqModalOpen(true)}
                          className="flex items-center space-x-2 space-x-reverse text-blue-700 hover:text-blue-900 font-bold text-base transition-colors w-full justify-start text-right group/srvlink"
                        >
                          <span className="font-extrabold text-blue-700 transition-transform group-hover/srvlink:-translate-x-1">‹</span>
                          <span>למידע נוסף</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Card 3: מידע נוסף (Left in RTL flow) */}
                  <div className="bg-[#f4f7fc]/70 border border-slate-100/50 rounded-3xl p-8 shadow-sm flex flex-col justify-between min-h-[380px] text-right hover:shadow-md transition-shadow duration-300">
                    <div className="space-y-6">
                      <div className="w-16 h-16 rounded-2xl bg-blue-50 text-[#132a82] flex items-center justify-center shadow-xs">
                        <FileText size={32} />
                      </div>
                      
                      <h4 className="text-[25px] font-black text-slate-800 leading-tight">מידע נוסף</h4>
                      
                      <div className="space-y-4 pt-2">
                        <button 
                          onClick={() => alert('חדש בדף: מאמרי מקצוע בנושא ניהול חובות ומזעור סיכונים יעלו בקרוב!')}
                          className="flex items-center space-x-2 space-x-reverse text-blue-700 hover:text-blue-900 font-bold text-base transition-colors w-full justify-start text-right group/srvlink"
                        >
                          <span className="font-extrabold text-blue-700 transition-transform group-hover/srvlink:-translate-x-1">‹</span>
                          <span>כתבות</span>
                        </button>

                        <button 
                          onClick={() => handleOpenContactWithProduct('ביטוח אשראי - מרכז מידע')}
                          className="flex items-center space-x-2 space-x-reverse text-blue-700 hover:text-blue-900 font-bold text-base transition-colors w-full justify-start text-right group/srvlink"
                        >
                          <span className="font-extrabold text-blue-700 transition-transform group-hover/srvlink:-translate-x-1">‹</span>
                          <span>מרכז מידע</span>
                        </button>

                        <button 
                          onClick={() => handleOpenContactWithProduct('כלל ביטוח אשראי')}
                          className="flex items-center space-x-2 space-x-reverse text-blue-700 hover:text-blue-900 font-bold text-base transition-colors w-full justify-start text-right group/srvlink"
                        >
                          <span className="font-extrabold text-blue-700 transition-transform group-hover/srvlink:-translate-x-1">‹</span>
                          <span>פרטים ליצירת קשר</span>
                        </button>
                      </div>
                    </div>
                  </div>

                </div>

              </div>
            </section>

            {/* INTERACTIVE DIGITAL PORTAL MODAL */}
            {isCreditPortalOpen && (
              <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto font-sans">
                <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl overflow-hidden border border-slate-100 animate-in zoom-in-95 duration-200">
                  
                  {/* Modal Header */}
                  <div className="bg-[#132a82] text-white p-6 md:p-8 flex items-center justify-between">
                    <div>
                      <h3 className="text-2xl font-black">הפורטל הדיגיטלי - כלל ביטוח אשראי Online</h3>
                      <p className="text-blue-100 text-sm mt-1">מערכת ניהול ובקרה עצמאית למבוטחי פוליסות אשראי</p>
                    </div>
                    <button 
                      onClick={() => setIsCreditPortalOpen(false)}
                      className="text-white/80 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      <X size={24} />
                    </button>
                  </div>

                  {/* Portal Tabs */}
                  <div className="flex border-b border-slate-200 bg-slate-50/50">
                    <button 
                      onClick={() => { setCreditPortalActiveTab('view_limits'); setIsCreditLimitSubmitted(false); }}
                      className={`flex-1 py-4 text-center font-extrabold text-base transition-all border-b-2 ${creditPortalActiveTab === 'view_limits' ? 'border-blue-700 text-blue-700 bg-white' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
                    >
                      צפייה בתקרות אשראי
                    </button>
                    <button 
                      onClick={() => { setCreditPortalActiveTab('request_limit'); setIsCreditLimitSubmitted(false); }}
                      className={`flex-1 py-4 text-center font-extrabold text-base transition-all border-b-2 ${creditPortalActiveTab === 'request_limit' ? 'border-blue-700 text-blue-700 bg-white' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
                    >
                      בקשת אשראי חדשה
                    </button>
                    <button 
                      onClick={() => { setCreditPortalActiveTab('invoice_copy'); setIsCreditLimitSubmitted(false); }}
                      className={`flex-1 py-4 text-center font-extrabold text-base transition-all border-b-2 ${creditPortalActiveTab === 'invoice_copy' ? 'border-blue-700 text-blue-700 bg-white' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
                    >
                      הפקת העתק חשבון
                    </button>
                  </div>

                  {/* Portal Body Content */}
                  <div className="p-8 min-h-[350px]">
                    
                    {/* View Limits Tab */}
                    {creditPortalActiveTab === 'view_limits' && (
                      <div className="space-y-6 animate-in fade-in duration-200">
                        <div className="flex flex-col md:flex-row gap-4">
                          <input 
                            type="text"
                            placeholder="הזן שם לקוח או ח.פ לחיפוש מהיר..."
                            className="flex-1 px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-700 text-base"
                            value={creditSearchQuery}
                            onChange={(e) => setCreditSearchQuery(e.target.value)}
                          />
                          <button className="bg-blue-700 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-800 transition-colors">
                            חפש חברה
                          </button>
                        </div>

                        {/* Search Results Table */}
                        <div className="border border-slate-100 rounded-2xl overflow-hidden bg-slate-50/30">
                          <div className="bg-slate-50 px-6 py-3.5 border-b border-slate-100 grid grid-cols-12 text-sm font-black text-slate-500 text-right">
                            <div className="col-span-4">שם חברת הלקוח</div>
                            <div className="col-span-3">מספר ח.פ</div>
                            <div className="col-span-3">תקרת אשראי מאושרת</div>
                            <div className="col-span-2">סטטוס</div>
                          </div>
                          
                          <div className="divide-y divide-slate-100">
                            {[
                              { name: 'אסם השקעות בע"מ', hp: '510002341', limit: '750,000 ₪', status: 'מאושר פעיל', badge: 'bg-emerald-50 text-emerald-700 border-emerald-100' },
                              { name: 'טמפו משקאות בע"מ', hp: '510012908', limit: '400,000 ₪', status: 'מאושר פעיל', badge: 'bg-emerald-50 text-emerald-700 border-emerald-100' },
                              { name: 'שופרסל בע"מ', hp: '510004562', limit: '1,200,000 ₪', status: 'מאושר פעיל', badge: 'bg-emerald-50 text-emerald-700 border-emerald-100' },
                              { name: 'ח.י. שיווק והפצה בע"מ', hp: '512290453', limit: '250,000 ₪', status: 'בבדיקת חתם', badge: 'bg-amber-50 text-amber-700 border-amber-100' },
                            ]
                            .filter(row => !creditSearchQuery || row.name.includes(creditSearchQuery) || row.hp.includes(creditSearchQuery))
                            .map((row, idx) => (
                              <div key={idx} className="px-6 py-4 grid grid-cols-12 text-sm font-bold text-slate-700 text-right items-center hover:bg-slate-50/50">
                                <div className="col-span-4 text-slate-900 font-extrabold">{row.name}</div>
                                <div className="col-span-3 text-slate-500 font-mono">{row.hp}</div>
                                <div className="col-span-3 text-blue-900">{row.limit}</div>
                                <div className="col-span-2">
                                  <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-black border ${row.badge}`}>{row.status}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* New Request Tab */}
                    {creditPortalActiveTab === 'request_limit' && (
                      <div className="animate-in fade-in duration-200">
                        {isCreditLimitSubmitted ? (
                          <div className="text-center py-10 space-y-4">
                            <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
                              <Check size={36} />
                            </div>
                            <h4 className="text-xl font-black text-slate-800">בקשת אשראי חדשה התקבלה!</h4>
                            <p className="text-slate-600 font-medium max-w-md mx-auto">
                              בקשתך לתקרת אשראי על סך <span className="font-extrabold text-blue-900">{creditLimitRequestedAmount} ₪</span> עבור חברת <span className="font-extrabold text-slate-900">{creditLimitCustomerName}</span> (ח.פ: {creditLimitCustomerID}) נקלטה במערכת בהצלחה ועברה לבחינת חתם אשראי.
                            </p>
                            <button 
                              onClick={() => {
                                setCreditLimitCustomerName('');
                                setCreditLimitCustomerID('');
                                setCreditLimitRequestedAmount('');
                                setIsCreditLimitSubmitted(false);
                              }}
                              className="mt-6 bg-[#132a82] text-white px-6 py-2.5 rounded-full font-bold text-sm hover:bg-blue-800 transition-colors"
                            >
                              הזן בקשה נוספת
                            </button>
                          </div>
                        ) : (
                          <form onSubmit={(e) => { e.preventDefault(); if(creditLimitCustomerName && creditLimitCustomerID && creditLimitRequestedAmount) { setIsCreditLimitSubmitted(true); } else { alert('נא למלא את כל השדות!'); } }} className="space-y-5 max-w-lg mx-auto">
                            <div className="space-y-1.5 text-right">
                              <label className="block text-sm font-black text-slate-700">שם חברת הלקוח</label>
                              <input 
                                type="text"
                                required
                                placeholder="לדוגמה: אסם השקעות בעמ"
                                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-700"
                                value={creditLimitCustomerName}
                                onChange={(e) => setCreditLimitCustomerName(e.target.value)}
                              />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-right">
                              <div className="space-y-1.5">
                                <label className="block text-sm font-black text-slate-700">מספר ח.פ</label>
                                <input 
                                  type="text"
                                  required
                                  placeholder="9 ספרות"
                                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-700 font-mono"
                                  value={creditLimitCustomerID}
                                  onChange={(e) => setCreditLimitCustomerID(e.target.value)}
                                />
                              </div>
                              <div className="space-y-1.5">
                                <label className="block text-sm font-black text-slate-700">גובה אשראי מבוקש (₪)</label>
                                <input 
                                  type="number"
                                  required
                                  placeholder="סכום בשקלים"
                                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-700"
                                  value={creditLimitRequestedAmount}
                                  onChange={(e) => setCreditLimitRequestedAmount(e.target.value)}
                                />
                              </div>
                            </div>
                            <button 
                              type="submit"
                              className="w-full bg-[#132a82] text-white py-3.5 rounded-xl font-black text-base hover:bg-blue-850 shadow-md transition-colors"
                            >
                              שלח בקשת אשראי לחיתום
                            </button>
                          </form>
                        )}
                      </div>
                    )}

                    {/* Invoice copy Tab */}
                    {creditPortalActiveTab === 'invoice_copy' && (
                      <div className="animate-in fade-in duration-200 space-y-6">
                        {/* Styled Document container */}
                        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 md:p-8 space-y-6 font-mono text-slate-700 text-sm max-w-2xl mx-auto text-right shadow-xs relative overflow-hidden">
                          {/* Diagonal watermark */}
                          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-12 text-blue-900/4 font-black text-6xl tracking-widest pointer-events-none select-none">
                            כלל ביטוח אשראי
                          </div>

                          <div className="flex justify-between items-start border-b border-slate-200 pb-4">
                            <div>
                              <p className="font-extrabold text-blue-900 text-base">כלל ביטוח אשראי בע"מ</p>
                              <p className="text-xs text-slate-400">ח.פ. 511002231 | טלפון: *8555</p>
                            </div>
                            <div className="text-left">
                              <p className="font-black text-slate-800">העתק חשבון / מצב פוליסה</p>
                              <p className="text-xs text-slate-400">תאריך הפקה: {new Date().toLocaleDateString('he-IL')}</p>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-y-2 text-xs border-b border-slate-200 pb-4">
                            <div><strong>מספר פוליסה:</strong> CL-99201-2026</div>
                            <div><strong>מבוטח ראשי:</strong> החברה שלכם בע"מ</div>
                            <div><strong>תקופת ביטוח:</strong> 01/01/2026 - 31/12/2026</div>
                            <div><strong>מטבע פוליסה:</strong> שקל חדש (ILS)</div>
                          </div>

                          <div className="space-y-2">
                            <p className="font-extrabold text-slate-800 text-xs">פירוט יתרות ופרמיות:</p>
                            <div className="flex justify-between py-1 border-b border-dashed border-slate-200">
                              <span>פרמיה שנתית מבוטחת כוללת:</span>
                              <span className="font-bold">24,500 ₪</span>
                            </div>
                            <div className="flex justify-between py-1 border-b border-dashed border-slate-200">
                              <span>סך תשלומים שהתקבלו:</span>
                              <span className="font-bold text-emerald-600">21,050 ₪</span>
                            </div>
                            <div className="flex justify-between py-1 border-b border-slate-200">
                              <span>פרמיה לתשלום מיידי שוטף:</span>
                              <span className="font-black text-blue-900 text-base">3,450 ₪</span>
                            </div>
                          </div>

                          <div className="flex justify-end gap-3 pt-4">
                            <button 
                              onClick={() => alert('מדפיס מסמך...')}
                              className="bg-white hover:bg-slate-100 text-slate-800 border border-slate-200 px-5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer"
                            >
                              הדפס חשבון
                            </button>
                            <button 
                              onClick={() => alert('קובץ PDF נשלח בהצלחה לתיבת הדואר האלקטרוני שלך!')}
                              className="bg-blue-700 hover:bg-blue-800 text-white px-5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer"
                            >
                              הורד קובץ PDF
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                  </div>

                </div>
              </div>
            )}

            {/* INTERACTIVE CREDIT FAQ ACCORDION MODAL */}
            {isCreditFaqModalOpen && (
              <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto font-sans">
                <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden border border-slate-100 animate-in zoom-in-95 duration-200">
                  
                  {/* Modal Header */}
                  <div className="bg-[#132a82] text-white p-6 md:p-8 flex items-center justify-between">
                    <div>
                      <h3 className="text-2xl font-black">שאלות ותשובות - ביטוח אשראי</h3>
                      <p className="text-blue-100 text-sm mt-1">כל מה שרציתם לדעת על הגנת חובות וביטוח עסקאות</p>
                    </div>
                    <button 
                      onClick={() => setIsCreditFaqModalOpen(false)}
                      className="text-white/80 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      <X size={24} />
                    </button>
                  </div>

                  {/* FAQ Accordions inside Modal */}
                  <div className="p-6 md:p-8 space-y-4 max-h-[500px] overflow-y-auto">
                    {[
                      {
                        q: 'מהו ביטוח אשראי וכיצד הוא מגן על העסק שלי?',
                        a: 'ביטוח אשראי מגן על העסק מפני הפסדים הנובעים מאי-תשלום של חובות מסחריים על ידי לקוחות (בארץ או בחו"ל), למשל כתוצאה מפשיטת רגל, פירוק או קשיים פיננסיים.'
                      },
                      {
                        q: 'מה ההבדל בין ביטוח אשראי מקומי לביטוח סחר חוץ?',
                        a: 'ביטוח אשראי מקומי מגן מפני סיכוני אשראי של לקוחות בישראל, בעוד ביטוח סיכוני סחר חוץ מגן מפני לקוחות בחו"ל וכולל גם כיסוי לסיכונים פוליטיים (כגון מלחמה, הלאמה או הגבלות מטבע).'
                      },
                      {
                        q: 'מהו מוצר ה-TOP UP ואיך הוא מסייע להגדלת מכירות?',
                        a: 'מוצר ה-TOP UP מאפשר להגדיל את תקרת האשראי המאושרת ללקוח מסוים בשיעור של עד 100% מעבר לאישור הבסיסי שניתן, מה שמאפשר לעסק לבצע עסקאות גדולות יותר בביטחון מלא.'
                      },
                      {
                        q: 'כיצד מבוצע תהליך חיתום האשראי של הלקוחות?',
                        a: 'כלל ביטוח אשראי מבצעת הערכת סיכונים שוטפת ומקצועית ללקוחותיכם על בסיס מידע פיננסי, היסטוריית תשלומים ומגמות שוק, ומעניקה לכם "תקרות אשראי" מאושרות לכל לקוח.'
                      },
                      {
                        q: 'מהו ביטוח הזמנות ומי צריך אותו?',
                        a: 'ביטוח הזמנות מיועד ליצרנים וספקים ומעניק הגנה עוד משלב ייצור ההזמנה (לפני המשלוח), למקרה שהלקוח נקלע לחדלות פירעון לפני שהסחורה סופקה.'
                      }
                    ].map((faq, idx) => (
                      <div key={idx} className="border border-slate-100 rounded-2xl overflow-hidden bg-slate-50/20">
                        <button 
                          onClick={() => setExpandedCreditFaqIndex(expandedCreditFaqIndex === idx ? null : idx)}
                          className="w-full text-right p-5 font-black text-slate-850 flex justify-between items-center hover:bg-slate-50 transition-colors"
                        >
                          <span>{faq.q}</span>
                          <span className="text-blue-700 mr-4 font-black text-lg">{expandedCreditFaqIndex === idx ? '−' : '+'}</span>
                        </button>
                        {expandedCreditFaqIndex === idx && (
                          <div className="px-5 pb-5 pt-1 text-slate-600 font-medium text-sm leading-relaxed border-t border-slate-50 bg-white animate-in slide-in-from-top-2 duration-200">
                            {faq.a}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                </div>
              </div>
            )}

          </div>
        ) : (
          /* LOANS AND MORTGAGES PAGE */
          <>
            {/* HERO SECTION - Matches Image 1 (Original layout and elements) */}
            <section className="relative overflow-hidden bg-[#ffffff] py-12 md:py-20 lg:py-24 border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Text column on the RIGHT (first child in RTL renders on the right side) */}
              <div className="lg:col-span-7 space-y-6 text-right">
                {/* Breadcrumb */}
                <nav className="flex items-center space-x-1.5 space-x-reverse text-sm text-[#16358c] font-medium mb-4 justify-start">
                  <span className="hover:underline cursor-pointer transition-colors" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>{t.actions.backToHome}</span>
                  <span className="text-slate-400">‹</span>
                  <span className="font-bold">{t.navTabs.loans}</span>
                </nav>

                {/* Header Title */}
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#16358c] tracking-tight leading-tight">
                  {t.navTabs.loans}
                </h1>

                {/* Subtitle / Paragraph */}
                <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-3xl font-medium">
                  {t.loansPage.heroSubtitle}
                </p>
                
                {/* Callout container - Styled exactly as Image 1 */}
                <div className="bg-[#f4f7fc]/80 border-r-4 border-[#16358c] p-6 rounded-l-2xl text-right my-6">
                  <p className="text-base md:text-[17px] text-slate-700 leading-relaxed font-semibold">
                    {t.loansPage.heroCallout}
                  </p>
                </div>

              </div>

              {/* Image column on the LEFT (second child in RTL renders on the left side) */}
              <div className="lg:col-span-5 flex justify-center">
                <div 
                  className="relative w-full max-w-md md:max-w-lg lg:max-w-none cursor-pointer overflow-hidden transition-all duration-300"
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    handleActionWithAdminCheck(() => {
                      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                        handleImageUpload(e.dataTransfer.files[0]);
                      }
                    });
                  }}
                  onClick={() => handleActionWithAdminCheck(() => fileInputRef.current?.click())}
                  title="לחץ להעלאת תמונה או גרור לכאן קובץ (ניתן גם להדביק ישירות Ctrl+V)"
                >
                  {/* Generated Hero Image - Borderless & Seamless as requested */}
                  <img 
                    src={currentHeroImage} 
                    alt="הלוואות ומשכנתאות כלל ביטוח" 
                    className="w-full h-auto object-contain transition-transform duration-300 hover:scale-[1.01]"
                    referrerPolicy="no-referrer"
                    id="img-hero"
                  />



                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    onChange={handleFileChange} 
                    accept="image/*" 
                    className="hidden" 
                  />
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* PRODUCTS CARDS SECTION - Matches User's Screenshot Exactly */}
        <section id="loans-anchors" className="py-16 bg-[#f8faff] border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Centered Big Title */}
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-[46px] font-black text-[#16358c] tracking-tight" id="products-heading">
                {t.loansPage.allLoansTitle}
              </h2>
            </div>

            {/* Cards Grid - 4 columns, perfectly aligned */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 max-w-7xl mx-auto">
              
              {/* Card 1: משכנתא */}
              <div className="bg-white rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.03)] hover:shadow-xl border border-slate-100/50 transition-all duration-300 flex flex-col justify-between items-center text-center hover:-translate-y-1 group">
                <div className="space-y-6 flex flex-col items-center w-full">
                  {/* Key in Hand / Custom Card 1 Image */}
                  <div 
                    className="relative group/cardimg w-36 h-36 flex items-center justify-center rounded-2xl bg-slate-50/50 hover:bg-blue-50/20 border border-transparent hover:border-blue-100 transition-all duration-300 p-2 cursor-pointer overflow-hidden"
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      handleActionWithAdminCheck(() => {
                        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                          handleCardImageUpload(1, e.dataTransfer.files[0]);
                        }
                      });
                    }}
                    onClick={() => {
                      handleActionWithAdminCheck(() => card1InputRef.current?.click());
                    }}
                    title="לחץ להחלפת תמונה או גרור קובץ לכאן"
                  >
                    {cardImage1 ? (
                      <div className="relative w-full h-full flex items-center justify-center">
                        <img 
                          src={cardImage1} 
                          alt="תמונת משכנתא" 
                          className="w-full h-full object-contain rounded-xl" 
                        />
                      </div>
                    ) : (
                      <div className="w-20 h-20 flex items-center justify-center text-[#16358c]">
                        <svg className="w-full h-full" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                          {/* Hand */}
                          <path d="M22 66C28 69 34 69 40 66C46 63 52 58 58 58H76C80.5 58 83 61 83 66C83 71 80.5 74 76 74H67" stroke="#16358c" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M28 63C34 75 46 81 58 81C70 81 76 75 79 69" stroke="#16358c" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M22 66C16 63 14 54 19 48C24 42 31 45 34 51" stroke="#16358c" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                          {/* Key */}
                          <path d="M46 42L64 24" stroke="#16358c" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                          <circle cx="68" cy="20" r="6" stroke="#16358c" strokeWidth="3" fill="#e6f0fa" />
                          <path d="M52 36L56 40" stroke="#16358c" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M48 40L51 43" stroke="#16358c" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </div>
                    )}

                    <input 
                      type="file" 
                      ref={card1InputRef} 
                      onChange={(e) => {
                        if (e.target.files && e.target.files[0]) {
                          handleCardImageUpload(1, e.target.files[0]);
                        }
                      }} 
                      accept="image/*" 
                      className="hidden" 
                    />
                  </div>
                  
                  <h3 className="text-[26px] font-black text-slate-800 tracking-tight">
                    {t.loansPage.card1Title}
                  </h3>
                  
                  <p className="text-slate-600 text-base leading-relaxed px-2 font-medium">
                    {t.loansPage.card1Desc}
                  </p>
                </div>

                <div className="w-full mt-8 pt-6 border-t border-slate-100 flex flex-col items-center space-y-4">
                  <p className="text-base font-extrabold text-slate-800">{t.loansPage.ourProducts}</p>
                  
                  <div className="space-y-3.5 w-full flex flex-col items-center">
                    <button 
                      onClick={() => handleOpenContactWithProduct('משכנתא רגילה')}
                      className="inline-flex items-center space-x-2 space-x-reverse text-[#16358c] hover:text-blue-800 font-extrabold text-base transition-all group/link cursor-pointer"
                    >
                      <span className="text-[#16358c] font-black transition-transform group-hover/link:-translate-x-1">‹</span>
                      <span>{t.loansPage.card1Product1}</span>
                    </button>
                    
                    <button 
                      onClick={() => handleOpenContactWithProduct('משכנתא הפוכה')}
                      className="inline-flex items-center space-x-2 space-x-reverse text-[#16358c] hover:text-blue-800 font-extrabold text-base transition-all group/link cursor-pointer"
                    >
                      <span className="text-[#16358c] font-black transition-transform group-hover/link:-translate-x-1">‹</span>
                      <span>{t.loansPage.card1Product2}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Card 2: הלוואות גמל והשתלמות */}
              <div className="bg-white rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.03)] hover:shadow-xl border border-slate-100/50 transition-all duration-300 flex flex-col justify-between items-center text-center hover:-translate-y-1 group">
                <div className="space-y-6 flex flex-col items-center w-full">
                  {/* Coins in Hand / Custom Card 2 Image */}
                  <div 
                    className="relative group/cardimg w-36 h-36 flex items-center justify-center rounded-2xl bg-slate-50/50 hover:bg-blue-50/20 border border-transparent hover:border-blue-100 transition-all duration-300 p-2 cursor-pointer overflow-hidden"
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      handleActionWithAdminCheck(() => {
                        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                          handleCardImageUpload(2, e.dataTransfer.files[0]);
                        }
                      });
                    }}
                    onClick={() => {
                      handleActionWithAdminCheck(() => card2InputRef.current?.click());
                    }}
                    title="לחץ להחלפת תמונה או גרור קובץ לכאן"
                  >
                    {cardImage2 ? (
                      <div className="relative w-full h-full flex items-center justify-center">
                        <img 
                          src={cardImage2} 
                          alt="תמונת הלוואות גמל" 
                          className="w-full h-full object-contain rounded-xl" 
                        />
                      </div>
                    ) : (
                      <div className="w-20 h-20 flex items-center justify-center text-[#16358c]">
                        <svg className="w-full h-full" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                          {/* Hand */}
                          <path d="M22 66C28 69 34 69 40 66C46 63 52 58 58 58H76C80.5 58 83 61 83 66C83 71 80.5 74 76 74H67" stroke="#16358c" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M28 63C34 75 46 81 58 81C70 81 76 75 79 69" stroke="#16358c" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M22 66C16 63 14 54 19 48C24 42 31 45 34 51" stroke="#16358c" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                          {/* Coins */}
                          <circle cx="48" cy="38" r="8" stroke="#16358c" strokeWidth="3" fill="#e6f0fa" />
                          <circle cx="62" cy="32" r="8" stroke="#16358c" strokeWidth="3" fill="#e6f0fa" />
                          <path d="M48 38M62 32" />
                          <circle cx="55" cy="44" r="8" stroke="#16358c" strokeWidth="3" fill="#e6f0fa" />
                        </svg>
                      </div>
                    )}

                    <input 
                      type="file" 
                      ref={card2InputRef} 
                      onChange={(e) => {
                        if (e.target.files && e.target.files[0]) {
                          handleCardImageUpload(2, e.target.files[0]);
                        }
                      }} 
                      accept="image/*" 
                      className="hidden" 
                    />
                  </div>
                  
                  <h3 className="text-[26px] font-black text-slate-800 tracking-tight">
                    {t.loansPage.card2Title}
                  </h3>
                  
                  <p className="text-slate-600 text-base leading-relaxed px-2 font-medium">
                    {t.loansPage.card2Desc}
                  </p>
                </div>

                <div className="w-full mt-8 pt-6 border-t border-slate-100 flex flex-col items-center space-y-4">
                  <p className="text-base font-extrabold text-slate-800">{t.loansPage.ourProducts}</p>
                  
                  <div className="space-y-3.5 w-full flex flex-col items-center">
                    <button 
                      onClick={() => handleOpenContactWithProduct('הלוואות גמל והשתלמות')}
                      className="inline-flex items-center space-x-2 space-x-reverse text-[#16358c] hover:text-blue-800 font-extrabold text-base transition-all group/link cursor-pointer"
                    >
                      <span className="text-[#16358c] font-black transition-transform group-hover/link:-translate-x-1">‹</span>
                      <span>{t.loansPage.card2Product1}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Card 3: הלוואות פנסיה */}
              <div className="bg-white rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.03)] hover:shadow-xl border border-slate-100/50 transition-all duration-300 flex flex-col justify-between items-center text-center hover:-translate-y-1 group">
                <div className="space-y-6 flex flex-col items-center w-full">
                  {/* Money Sack in Hand / Custom Card 3 Image */}
                  <div 
                    className="relative group/cardimg w-36 h-36 flex items-center justify-center rounded-2xl bg-slate-50/50 hover:bg-blue-50/20 border border-transparent hover:border-blue-100 transition-all duration-300 p-2 cursor-pointer overflow-hidden"
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      handleActionWithAdminCheck(() => {
                        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                          handleCardImageUpload(3, e.dataTransfer.files[0]);
                        }
                      });
                    }}
                    onClick={() => {
                      handleActionWithAdminCheck(() => card3InputRef.current?.click());
                    }}
                    title="לחץ להחלפת תמונה או גרור קובץ לכאן"
                  >
                    {cardImage3 ? (
                      <div className="relative w-full h-full flex items-center justify-center">
                        <img 
                          src={cardImage3} 
                          alt="תמונת הלוואות פנסיה" 
                          className="w-full h-full object-contain rounded-xl" 
                        />
                      </div>
                    ) : (
                      <div className="w-20 h-20 flex items-center justify-center text-[#16358c]">
                        <svg className="w-full h-full" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                          {/* Hand */}
                          <path d="M22 66C28 69 34 69 40 66C46 63 52 58 58 58H76C80.5 58 83 61 83 66C83 71 80.5 74 76 74H67" stroke="#16358c" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M28 63C34 75 46 81 58 81C70 81 76 75 79 69" stroke="#16358c" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M22 66C16 63 14 54 19 48C24 42 31 45 34 51" stroke="#16358c" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                          {/* Money Bag */}
                          <path d="M44 44C44 34 47 28 53 28C59 28 62 34 62 44C62 52 57 55 53 55C49 55 44 52 44 44Z" stroke="#16358c" strokeWidth="3" fill="#e6f0fa" />
                          <path d="M48 28C48 25 51 23 53 23C55 23 58 25 58 28" stroke="#16358c" strokeWidth="2.5" strokeLinecap="round" />
                          <path d="M47 32H59" stroke="#16358c" strokeWidth="2.5" />
                        </svg>
                      </div>
                    )}

                    <input 
                      type="file" 
                      ref={card3InputRef} 
                      onChange={(e) => {
                        if (e.target.files && e.target.files[0]) {
                          handleCardImageUpload(3, e.target.files[0]);
                        }
                      }} 
                      accept="image/*" 
                      className="hidden" 
                    />
                  </div>
                  
                  <h3 className="text-[26px] font-black text-slate-800 tracking-tight">
                    {t.loansPage.card3Title}
                  </h3>
                  
                  <p className="text-slate-600 text-base leading-relaxed px-2 font-medium">
                    {t.loansPage.card3Desc}
                  </p>
                </div>

                <div className="w-full mt-8 pt-6 border-t border-slate-100 flex flex-col items-center space-y-4">
                  <p className="text-base font-extrabold text-slate-800">{t.loansPage.ourProducts}</p>
                  
                  <div className="space-y-3.5 w-full flex flex-col items-center">
                    <button 
                      onClick={() => handleOpenContactWithProduct('הלוואות פנסיה')}
                      className="inline-flex items-center space-x-2 space-x-reverse text-[#16358c] hover:text-blue-800 font-extrabold text-base transition-all group/link cursor-pointer"
                    >
                      <span className="text-[#16358c] font-black transition-transform group-hover/link:-translate-x-1">‹</span>
                      <span>{t.loansPage.card3Product1}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Card 4: הלוואות ביטוח ופיננסים */}
              <div className="bg-white rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.03)] hover:shadow-xl border border-slate-100/50 transition-all duration-300 flex flex-col justify-between items-center text-center hover:-translate-y-1 group">
                <div className="space-y-6 flex flex-col items-center w-full">
                  {/* Wallet in Hand / Custom Card 4 Image */}
                  <div 
                    className="relative group/cardimg w-36 h-36 flex items-center justify-center rounded-2xl bg-slate-50/50 hover:bg-blue-50/20 border border-transparent hover:border-blue-100 transition-all duration-300 p-2 cursor-pointer overflow-hidden"
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      handleActionWithAdminCheck(() => {
                        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                          handleCardImageUpload(4, e.dataTransfer.files[0]);
                        }
                      });
                    }}
                    onClick={() => {
                      handleActionWithAdminCheck(() => card4InputRef.current?.click());
                    }}
                    title="לחץ להחלפת תמונה או גרור קובץ לכאן"
                  >
                    {cardImage4 ? (
                      <div className="relative w-full h-full flex items-center justify-center">
                        <img 
                          src={cardImage4} 
                          alt="תמונת הלוואות ביטוח ופיננסים" 
                          className="w-full h-full object-contain rounded-xl" 
                        />
                      </div>
                    ) : (
                      <div className="w-20 h-20 flex items-center justify-center text-[#16358c]">
                        <svg className="w-full h-full" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                          {/* Wallet Outline */}
                          <path d="M42 28H76C78.5 28 80 29.5 80 32V52C80 54.5 78.5 56 76 56H42C39.5 56 38 54.5 38 52V32C38 29.5 39.5 28 42 28Z" stroke="#16358c" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="#e6f0fa" />
                          {/* Wallet Flap / Button */}
                          <path d="M72 38H80V46H72C70 46 69 44.5 69 42C69 39.5 70 38 72 38Z" stroke="#16358c" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="white" />
                          <circle cx="75" cy="42" r="2" fill="#16358c" />
                          {/* Bills sticking out */}
                          <path d="M48 28V20C48 18 52 16 58 18L72 23V28" stroke="#16358c" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M54 28V23C54 21 58 20 64 21.5L74 25" stroke="#16358c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          {/* Hand supporting wallet */}
                          <path d="M22 66C28 69 34 69 40 66C46 63 52 58 58 58H76C80.5 58 83 61 83 66C83 71 80.5 74 76 74H67" stroke="#16358c" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M28 63C34 75 46 81 58 81C70 81 76 75 79 69" stroke="#16358c" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M22 66C16 63 14 54 19 48C24 42 31 45 34 51" stroke="#16358c" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </div>
                    )}

                    <input 
                      type="file" 
                      ref={card4InputRef} 
                      onChange={(e) => {
                        if (e.target.files && e.target.files[0]) {
                          handleCardImageUpload(4, e.target.files[0]);
                        }
                      }} 
                      accept="image/*" 
                      className="hidden" 
                    />
                  </div>
                  
                  <h3 className="text-[26px] font-black text-slate-800 tracking-tight leading-tight">
                    {t.loansPage.card4Title}
                  </h3>
                  
                  <p className="text-slate-600 text-base leading-relaxed px-2 font-medium">
                    {t.loansPage.card4Desc}
                  </p>
                </div>

                <div className="w-full mt-8 pt-6 border-t border-slate-100 flex flex-col items-center space-y-4">
                  <p className="text-base font-extrabold text-slate-800">{t.loansPage.ourProducts}</p>
                  
                  <div className="space-y-3.5 w-full flex flex-col items-center">
                    <button 
                      onClick={() => handleOpenContactWithProduct('הלוואות ביטוח ופיננסים')}
                      className="inline-flex items-center space-x-2 space-x-reverse text-[#16358c] hover:text-blue-800 font-extrabold text-base transition-all group/link cursor-pointer"
                    >
                      <span className="text-[#16358c] font-black transition-transform group-hover/link:-translate-x-1">‹</span>
                      <span>{t.loansPage.card4Product1}</span>
                    </button>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>



        {/* FAQs SECTION - Matches Image 4 exactly */}
        <section className="py-16 bg-slate-50 border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Header section title */}
            <div className="text-right mb-12 space-y-3">
              <h2 className="text-3xl md:text-4xl font-black text-[#1a3b8b]" id="faq-heading">
                שאלות ותשובות בנושא משכנתאות
              </h2>
              <div className="w-24 h-1 bg-blue-600 rounded"></div>
            </div>

            {/* Questions Grid: Two Columns */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-4">
              
              {/* FAQ Column 1 */}
              <div className="space-y-4">
                {faqs.slice(0, 5).map((faq) => (
                  <div 
                    key={faq.id} 
                    className="bg-white rounded-xl border border-slate-100 overflow-hidden shadow-sm hover:shadow transition-all duration-200"
                  >
                    <button
                      onClick={() => setExpandedFaq(expandedFaq === faq.id ? null : faq.id)}
                      className="w-full flex items-center justify-between p-5 text-right font-bold text-slate-800 hover:text-blue-800 transition-colors cursor-pointer"
                    >
                      <span className="text-[16px] md:text-lg">{faq.question}</span>
                      <span className="text-blue-600 shrink-0 mr-4">
                        {expandedFaq === faq.id ? (
                          <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center">
                            <ChevronUp size={20} />
                          </div>
                        ) : (
                          <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">
                            <ChevronDown size={20} />
                          </div>
                        )}
                      </span>
                    </button>
                    
                    {expandedFaq === faq.id && (
                      <div className="px-5 pb-5 pt-1 text-[15px] text-slate-600 leading-relaxed border-t border-slate-50 bg-slate-50/50 animate-in fade-in slide-in-from-top-2 duration-200">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* FAQ Column 2 */}
              <div className="space-y-4">
                {faqs.slice(5).map((faq) => (
                  <div 
                    key={faq.id} 
                    className="bg-white rounded-xl border border-slate-100 overflow-hidden shadow-sm hover:shadow transition-all duration-200"
                  >
                    <button
                      onClick={() => setExpandedFaq(expandedFaq === faq.id ? null : faq.id)}
                      className="w-full flex items-center justify-between p-5 text-right font-bold text-slate-800 hover:text-blue-800 transition-colors cursor-pointer"
                    >
                      <span className="text-[16px] md:text-lg">{faq.question}</span>
                      <span className="text-blue-600 shrink-0 mr-4">
                        {expandedFaq === faq.id ? (
                          <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center">
                            <ChevronUp size={20} />
                          </div>
                        ) : (
                          <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">
                            <ChevronDown size={20} />
                          </div>
                        )}
                      </span>
                    </button>
                    
                    {expandedFaq === faq.id && (
                      <div className="px-5 pb-5 pt-1 text-[15px] text-slate-600 leading-relaxed border-t border-slate-50 bg-slate-50/50 animate-in fade-in slide-in-from-top-2 duration-200">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                ))}
              </div>

            </div>

            {/* Legal Disclaimers & Regulatory Notices - Match bottom of Image 4 */}
            <div className="mt-16 bg-white/70 rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-4 text-xs text-slate-500 leading-relaxed text-justify">
              <div className="flex items-start space-x-2 space-x-reverse">
                <Info size={16} className="text-blue-600 shrink-0 mt-0.5" />
                <p>
                  מתן ההלוואה הינו בכפוף לשיקול דעתה הבלעדי של החברה, כפי שנקבעים מעת לעת וכפי שיהיו במועד נטילת ההלוואה בפועל והכל בהתאם להוראות הסכם ההלוואה והוראות כל דין. אי עמידה בפרעון ההלוואה עלול לגרור חיוב בריבית פיגורים והליכי הוצאה לפועל.
                </p>
              </div>

              <div className="border-t border-slate-200 pt-4 space-y-3">
                <p>
                  הודעה בנוגע לקבלת חיווי אשראי: הננו להודיעך כי לשם בדיקת זכאותך ובחינת התקשרות עמך בעסקת אשראי, בכוונת כלל לפנות ללשכת חיווי אשראי בבקשה לקבלת חיווי אשראי לגביך. לצורך כך, לשכת האשראי תגיש לבנק ישראל בקשה לקבלת נתוני אשראי לגביך, הכלולים במאגר נתוני האשראי בבנק ישראל.
                </p>
                <div className="text-right font-mono" dir="rtl">
                  <p className="font-bold text-slate-600 pb-1">:إشعار بشأن استلام مؤشر قروض</p>
                  <p className="text-[11px] text-slate-400">
                    نود إبلاغك أنه من أجل التحقق من أهليتك والنظر في الدخول في معاملة قروض معك، نعتزم الاتصال بمنظمة القروض لطلب الحصول على مؤشر قروض خاص بك. لهذا الغرض، ستقدم منظمة القروض لبنك إسرائيل طلبًا للحصول على معطيات قروض عنك، مدرجة في قاعدة معطيات القروض في بنك إسرائيل.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </section>
      </>
    )}
  </main>

      {/* FOOTER SECTION - Matches Image 5 exactly */}
      <footer className="bg-[#eef2fc] text-slate-700 pt-16 pb-12 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Main 5-Column Grid with Header categories */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 text-start text-sm">
            
            {/* Column 1: Social links (App downloads removed per user request) */}
            <div className="col-span-2 lg:col-span-1 space-y-4 text-start">
              <p className="text-base font-extrabold text-slate-800">{t.footer.socialTitle}</p>
              <div className="flex gap-5 justify-start items-center">
                <a 
                  href="https://www.youtube.com/@clalinsurance" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full bg-[#FF0000] text-white flex items-center justify-center hover:opacity-90 active:scale-95 transition-all shadow-[0_3px_10px_rgba(255,0,0,0.2)]"
                  title="YouTube"
                >
                  <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" fill="#FFFFFF"/>
                    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="#FF0000"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Column 2: חיסכון, הלוואות ומשכנתאות */}
            <div className="space-y-4">
              <h4 className="font-black text-slate-950 border-b border-slate-300 pb-2 text-base">{t.footer.colSavingsTitle}</h4>
              <ul className="space-y-2 text-xs text-slate-600">
                {['משכנתא', 'משכנתא הפוכה', 'הלוואה לכל מטרה', 'הלוואות גמל והשתלמות', 'הלוואות פנסיה', 'הלוואות ביטוח ופיננסים', 'ביטוח אובדן כושר עבודה', 'ביטוח מנהלים', 'חיסכון פיננסי לעתיד', 'פנסיה', 'פנסיה מבטיחה', 'פנסיה לעצמאים', 'הפרשות לפנסיה', 'פרישה', 'קופת גמל', 'חיסכון לכל ילד', 'קרן השתלמות', 'קרן השתלמות לעצמאים', 'קופת גמל להשקעה', 'תשואות קופות גמל להשקעה', 'הצהרה על מדיניות השקעה', 'רשימת מסלולים כשרים'].map((item) => (
                  <li key={item}><a href={`#${item}`} className="hover:text-blue-800 transition-colors hover:underline">{item}</a></li>
                ))}
              </ul>
            </div>

            {/* Column 3: ביטוח */}
            <div className="space-y-4">
              <h4 className="font-black text-slate-950 border-b border-slate-300 pb-2 text-base">{t.footer.colInsuranceTitle}</h4>
              <ul className="space-y-2 text-xs text-slate-600">
                {['הצעת מחיר לביטוח רכב', 'ביטוח רכב', 'clalBEHAVE', 'השוואת ביטוח רכב', 'ביטוח מקיף לרכב', 'ביטוח חובה', 'ביטוח לפי קילומטר', 'ביטוח נהג חדש', 'נהג זמני', 'ביטוח צד ג\'', 'ביטוח נסיעות לחו"ל', 'ביטוח בריאות', 'ביטוח מחלות קשות', 'ביטוח משכנתא', 'ביטוח מבנה למשכנתא', 'ביטוח דירה', 'ביטוח סייבר', 'ביטוח חיים', 'ביטוח עסק', 'ביטוח אחריות מקצועיות'].map((item) => (
                  <li key={item}><a href={`#${item}`} className="hover:text-blue-800 transition-colors hover:underline">{item}</a></li>
                ))}
              </ul>
            </div>

            {/* Column 4: שימושי */}
            <div className="space-y-4">
              <h4 className="font-black text-slate-950 border-b border-slate-300 pb-2 text-base">{t.footer.colToolsTitle}</h4>
              <ul className="space-y-2 text-xs text-slate-600">
                {['איתור סוכן ביטוח', 'ביטול/עדכון מינוי סוכן', 'איתור שרברבים', 'רשימת רופאים', 'איתור ליווי פיננסי', 'מחשבון עלות שנתית צפויה', 'מחשבון תשואות', 'מחשבון גמל', 'מחשבון משכנתא', 'מחשבון ריסק', 'מחשבון תגמולי בריאות', 'מחשבון ביטוח דירה', 'מחשבון חשיפת שילוב מסלולי השקעה', 'השוואת קרנות פנסיה', 'השוואת קרנות השתלמות', 'משכת קרן השתלמות', 'מבצעים לסוכנים', 'מפת אתר'].map((item) => (
                  <li key={item}><a href={`#${item}`} className="hover:text-blue-800 transition-colors hover:underline">{item}</a></li>
                ))}
              </ul>
            </div>

            {/* Column 5: לשירותך */}
            <div className="space-y-4">
              <h4 className="font-black text-slate-950 border-b border-slate-300 pb-2 text-base">{t.footer.colServiceTitle}</h4>
              <ul className="space-y-2 text-xs text-slate-600">
                {['כרטיס האשראי Clal Pay', 'לאפליקציה של כלל', 'מרכז החוסן של כלל', 'שירות לקוחות', 'אמנת השירות', 'פניות הציבור', 'פנייה ישירה לסמנכ"ל השירות', 'טופס ערעור', 'מדיניות הפרטיות', 'מדיניות שימוש בבינה מלאכותית', 'מדיניות פרטיות למועמדים לעבודה', 'תנאי גישה', 'פודקאסט', 'בקשה לקבלת מידע/ביטול', 'ביטול פוליסה קיימת', 'ניוד פוליסות - מקדמי קצבה', 'בדיקת קיום פוליסת רכב חובה', 'האם הרכב מבוטח בכלל', 'תובענות ייצוגיות'].map((item) => (
                  <li key={item}><a href={`#${item}`} className="hover:text-blue-800 transition-colors hover:underline">{item}</a></li>
                ))}
              </ul>
            </div>

            {/* Column 6: חברת ביטוח */}
            <div className="space-y-4">
              <h4 className="font-black text-slate-950 border-b border-slate-300 pb-2 text-base">{t.footer.colCompanyTitle}</h4>
              <ul className="space-y-2 text-xs text-slate-600">
                {['חברת ביטוח', 'אודות קבוצת כלל', 'אודות כלל ביטוח', 'אודות כלל פנסיה וגמל', 'אודות כלל ביטוח אשראי', 'כלל ניהול פיננסים', 'ניווט בעולם ההשקעות והפיננסים', 'קשרי משקיעים', 'Investor Relations', 'דיווחים מיידיים', 'נתונים ומידע', 'אחריות תאגידית', 'אמות מידה לבחינת איכות ממשל תאגידי', 'הסדרי נגישות', 'הצהרת נגישות', 'סרטון מידע ללקוח', 'English'].map((item) => (
                  <li key={item}><a href={`#${item}`} className="hover:text-blue-800 transition-colors hover:underline">{item}</a></li>
                ))}
              </ul>
            </div>

          </div>

          {/* Bottom Copyright bar */}
          <div className="mt-16 pt-8 border-t border-slate-300 text-center text-xs text-slate-500">
            <p className="font-bold">{t.footer.tagline}</p>
            <p className="mt-2">
              <span 
                onClick={() => {
                  setIsSecretCodeOpen(true);
                  setSecretPassword('');
                  setAdminErrorMsg('');
                }}
                className="cursor-pointer hover:text-slate-800 transition-colors select-none font-bold text-sm px-1.5"
                title=""
                id="btn-secret-admin-trigger"
              >
                ©
              </span>{t.footer.rights}
            </p>
          </div>

        </div>
      </footer>

      {/* DYNAMIC SIDE LEAD/CONTACT DRAWER / MODAL */}
      {isContactOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" onClick={() => setIsContactOpen(false)}></div>
          
          <div className="fixed inset-y-0 left-0 sm:left-auto sm:right-0 max-w-full flex">
            <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between transform transition-transform duration-300 ease-in-out">
              
              {/* Header */}
              <div className="px-6 py-6 bg-[#1a3b8b] text-white flex items-center justify-between">
                <div className="space-y-1">
                  <h3 className="text-xl font-bold">{t.form.title}</h3>
                  <p className="text-xs text-blue-200">{t.form.subtitle}</p>
                </div>
                <button 
                  onClick={() => setIsContactOpen(false)}
                  className="text-white hover:text-blue-200 p-1 bg-white/10 rounded-full transition-colors cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Form Content */}
              <div className="flex-1 overflow-y-auto px-6 py-8">
                {isSubmitted ? (
                  <div className="flex flex-col items-center justify-center h-full text-center space-y-4 animate-in zoom-in-95 duration-300">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 animate-bounce">
                      <Check size={36} />
                    </div>
                    <h4 className="text-2xl font-bold text-slate-800">{t.form.successTitle}</h4>
                    <p className="text-slate-500 text-sm max-w-xs mx-auto">
                      {t.form.successMessage}
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmitContact} className="space-y-6">
                    
                    {/* Loan Product selector */}
                    <div className="space-y-2">
                      <label className="block text-sm font-bold text-slate-700">{t.form.productLabel}</label>
                      <select 
                        value={selectedProduct}
                        onChange={(e) => {
                          setSelectedProduct(e.target.value);
                          setFormData(prev => ({ ...prev, loanType: e.target.value }));
                        }}
                        className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600 bg-slate-50 font-medium"
                      >
                        <option value="משכנתא">{t.products.mortgage}</option>
                        <option value="משכנתא הפוכה">{t.products.reverseMortgage}</option>
                        <option value="הלוואה לכל מטרה">{t.products.allPurposeLoan}</option>
                        <option value="הלוואות גמל והשתלמות">{t.products.studyFundLoan}</option>
                        <option value="הלוואות פנסיה">{t.products.pensionLoan}</option>
                        <option value="הלוואות ביטוח ופיננסים">{t.products.insuranceLoan}</option>
                        <option value="ייעוץ פיננסי כללי">{t.products.generalConsultation}</option>
                      </select>
                    </div>

                    {/* Name input */}
                    <div className="space-y-2">
                      <label className="block text-sm font-bold text-slate-700">{t.form.nameLabel}</label>
                      <div className="relative">
                        <div className={`absolute inset-y-0 ${t.dir === 'rtl' ? 'right-0 pr-3.5' : 'left-0 pl-3.5'} flex items-center text-slate-400`}>
                          <User size={18} />
                        </div>
                        <input 
                          type="text" 
                          required
                          placeholder=""
                          value={formData.name}
                          onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                          className={`w-full border border-slate-200 rounded-xl py-3 text-sm focus:outline-none focus:border-blue-600 ${t.dir === 'rtl' ? 'pr-10 pl-4 text-right' : 'pl-10 pr-4 text-left'}`}
                        />
                      </div>
                    </div>

                    {/* Phone input */}
                    <div className="space-y-2">
                      <label className="block text-sm font-bold text-slate-700">{t.form.phoneLabel}</label>
                      <div className="relative">
                        <div className={`absolute inset-y-0 ${t.dir === 'rtl' ? 'right-0 pr-3.5' : 'left-0 pl-3.5'} flex items-center text-slate-400`}>
                          <Phone size={18} />
                        </div>
                        <input 
                          type="tel" 
                          required
                          placeholder=""
                          value={formData.phone}
                          onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                          className={`w-full border border-slate-200 rounded-xl py-3 text-sm focus:outline-none focus:border-blue-600 ${t.dir === 'rtl' ? 'pr-10 pl-4 text-right' : 'pl-10 pr-4 text-left'}`}
                        />
                      </div>
                    </div>

                    {/* Message input */}
                    <div className="space-y-2">
                      <label className="block text-sm font-bold text-slate-700">{t.form.messageLabel}</label>
                      <textarea 
                        rows={3}
                        placeholder={t.form.messagePlaceholder}
                        value={formData.message}
                        onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                        className={`w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600 ${t.dir === 'rtl' ? 'text-right' : 'text-left'}`}
                      />
                    </div>

                    <button 
                      type="submit"
                      className="w-full bg-[#1a3b8b] hover:bg-blue-800 text-white font-black py-4 rounded-xl transition-all duration-200 shadow-md text-center block cursor-pointer active:scale-[0.98]"
                    >
                      {t.actions.submit}
                    </button>

                    <div className="relative flex py-4 items-center justify-center">
                      <div className="flex-grow border-t border-slate-200"></div>
                      <span className="flex-shrink mx-4 text-slate-400 text-xs font-bold">{t.actions.directDigital}</span>
                      <div className="flex-grow border-t border-slate-200"></div>
                    </div>

                    <a 
                      href="https://wa.me/972796079107"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full bg-[#e8faf0] hover:bg-[#d4f5e1] text-[#128C7E] font-black py-3 px-4 rounded-xl transition-all duration-200 text-center flex items-center justify-center gap-2 border border-[#b2edd3] cursor-pointer"
                    >
                      <MessageCircle size={18} className="fill-[#128C7E]" />
                      <span>{t.actions.whatsappText} (079-607-9107)</span>
                    </a>

                  </form>
                )}
              </div>

              {/* Footer Terms */}
              <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 text-center text-[11px] text-slate-400">
                {t.form.securityBadge}
              </div>

            </div>
          </div>
        </div>
      )}

      {/* Quick floating contact us widget */}
      <div className="fixed bottom-6 right-6 z-30">
        <button 
          onClick={() => handleOpenContactWithProduct('משכנתא')}
          className="bg-[#1a3b8b] hover:bg-blue-800 active:scale-95 text-white font-bold p-4 rounded-full shadow-2xl transition-all duration-200 flex items-center space-x-2 space-x-reverse cursor-pointer border border-white/20 animate-bounce"
          title="השאירו פרטים לנציג"
          id="btn-floating-contact"
        >
          <Phone size={22} />
          <span className="hidden sm:inline text-sm pr-1">נציג יחזור אליך</span>
        </button>
      </div>

      {/* WhatsApp floating support widget */}
      <div className="fixed bottom-6 left-6 z-30">
        <a 
          href="https://wa.me/972796079107"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#25D366] hover:bg-[#128C7E] active:scale-95 text-white font-bold p-4 rounded-full shadow-2xl transition-all duration-200 flex items-center gap-2 cursor-pointer border border-white/20 hover:scale-[1.03] animate-pulse"
          title="פנייה למוקד שירות ב-WhatsApp"
          id="btn-floating-whatsapp"
        >
          <MessageCircle size={22} className="fill-white" />
          <span className="hidden sm:inline text-sm pl-1 font-extrabold">מוקד WhatsApp</span>
        </a>
      </div>

      {/* HIGHLY POLISHED ADMIN EDITING BAR (Only shown when image editing is active) */}
      {isEditingEnabled && (
        <div 
          dir="rtl"
          className="fixed top-0 inset-x-0 z-50 bg-[#10245a] text-white border-b border-blue-900 shadow-2xl py-3.5 px-4 md:px-10 flex flex-col sm:flex-row justify-between items-center gap-3 animate-in slide-in-from-top duration-300"
        >
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-3 w-3 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
            </span>
            <p className="text-sm md:text-base font-extrabold tracking-tight">
              מצב עריכת תמונות פעיל <span className="text-amber-400 font-medium text-xs md:text-sm mr-2">(לחץ/גרור תמונה כלשהי באתר כדי להחליפה)</span>
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            {/* Save Button */}
            <button
              onClick={handleSaveImagesToServer}
              disabled={isSavingImages}
              className={`px-5 py-2 text-xs font-black rounded-xl cursor-pointer transition-all shadow-md border flex items-center gap-2 ${
                saveImagesStatus === 'success'
                  ? 'bg-emerald-600 border-emerald-500 text-white'
                  : saveImagesStatus === 'error'
                  ? 'bg-red-600 border-red-500 text-white'
                  : 'bg-amber-500 hover:bg-amber-400 border-amber-400 text-slate-950 font-black'
              }`}
            >
              {isSavingImages ? (
                <>
                  <span className="w-3.5 h-3.5 border-2 border-slate-950/30 border-t-slate-950 rounded-full animate-spin"></span>
                  <span>שומר שינויים בשרת...</span>
                </>
              ) : saveImagesStatus === 'success' ? (
                <>
                  <Check size={14} strokeWidth={3} />
                  <span>נשמר בהצלחה לכולם!</span>
                </>
              ) : saveImagesStatus === 'error' ? (
                <span>שגיאה בשמירה</span>
              ) : (
                <>
                  <span>שמור תמונות קבוע לכולם 💾</span>
                </>
              )}
            </button>

            {/* Exit Button */}
            <button
              onClick={() => {
                setIsEditingEnabled(false);
                setIsAdminOpen(true); // Return to admin panel
              }}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5"
            >
              <span>יציאה וחזרה ללוח בקרה ⚙️</span>
            </button>
          </div>
        </div>
      )}

      {/* SECRET SYSTEM ACCESS KEY DIALOG (NO mentions of Admin or Leads to stay completely secret) */}
      {isSecretCodeOpen && (
        <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-in fade-in duration-200" dir="rtl">
          <div className="bg-slate-950 rounded-3xl p-6 sm:p-8 max-w-sm w-full shadow-2xl border border-slate-900 relative flex flex-col items-center">
            <button 
              onClick={() => setIsSecretCodeOpen(false)}
              className="absolute top-4 left-4 text-slate-600 hover:text-slate-400 cursor-pointer transition-colors"
            >
              <X size={20} />
            </button>
            
            <div className="mb-6 mt-2 text-center">
              <Lock size={28} className="text-slate-800 animate-pulse mx-auto" />
            </div>

            <form 
              onSubmit={(e) => {
                e.preventDefault();
                if (secretPassword === '2534') {
                  setIsAdminOpen(true);
                  setIsSecretCodeOpen(false);
                  setSecretPassword('');
                  setAdminErrorMsg('');
                  localStorage.setItem('clal_is_admin_user', 'true');
                  setHasAdminAccess(true);
                } else {
                  setAdminErrorMsg('error');
                }
              }}
              className="w-full space-y-4"
            >
              <div>
                <input 
                  type="password"
                  placeholder=""
                  value={secretPassword}
                  onChange={(e) => setSecretPassword(e.target.value)}
                  className={`w-full text-center tracking-[0.5em] text-2xl font-mono px-4 py-3 border rounded-2xl focus:outline-none transition-all bg-slate-900/60 text-white ${
                    adminErrorMsg === 'error' 
                      ? 'border-red-900/50 focus:border-red-800 focus:ring-1 focus:ring-red-800' 
                      : 'border-slate-900 focus:border-slate-800 focus:ring-1 focus:ring-slate-800'
                  }`}
                  autoFocus
                />
              </div>

              <button 
                type="submit"
                className="w-full bg-slate-900 hover:bg-slate-850 text-slate-500 hover:text-slate-300 py-3.5 rounded-2xl transition-all border border-slate-900 flex items-center justify-center active:scale-95 cursor-pointer"
              >
                <Key size={18} />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* FULL-SCREEN SECRET ADMIN PANEL (LEADS MANAGEMENT) */}
      {isAdminOpen && (
        <div className="fixed inset-0 bg-slate-900/95 backdrop-blur-lg z-50 flex flex-col overflow-y-auto font-sans text-slate-800 animate-in fade-in duration-300" dir="rtl">
          
          {/* Header */}
          <header className="bg-slate-950 border-b border-slate-800 text-white py-4 px-4 sm:px-6 md:px-10 flex flex-col sm:flex-row justify-between items-center gap-4 sticky top-0 z-10 shadow-lg">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#9effb8] text-slate-950 rounded-xl flex items-center justify-center font-black text-xl shadow-md">
                ק
              </div>
              <div>
                <h2 className="text-lg md:text-xl font-black tracking-tight">לוח בקרה דיגיטלי - כלל ביטוח ופיננסים</h2>
                <p className="text-[10px] text-slate-400">ניהול, מעקב וייצוא פניות של לקוחות שנרשמו במערכת</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button 
                onClick={() => {
                  setIsAdminOpen(false); // Close full screen admin panel so they can click the page
                  setIsEditingEnabled(true); // Turn on editing
                }}
                className="bg-amber-500 hover:bg-amber-400 text-slate-950 px-4 py-2 rounded-xl text-xs font-black flex items-center gap-2 border border-amber-400 cursor-pointer transition-all shadow-md hover:scale-[1.02] active:scale-95"
                title="עבור למצב עריכה והחלפה של תמונות בלחיצה ישירה על דפי האתר"
              >
                <Unlock size={14} strokeWidth={2.5} />
                <span>✏️ ערוך תמונות באתר</span>
              </button>

              <button 
                onClick={() => {
                  const name = prompt('הזן שם לקוח:');
                  const phone = prompt('הזן מספר טלפון:');
                  const email = prompt('הזן אימייל (אופציונלי):') || '';
                  const loanType = prompt('הזן סוג מוצר (למשל: משכנתא הפוכה):') || 'כללי';
                  const message = prompt('הזן הערה/הודעה:') || '';
                  if (name && phone) {
                    const manualLead: ContactRequest = {
                      id: Math.random().toString(36).substr(2, 9),
                      name,
                      phone,
                      email,
                      loanType,
                      message,
                      timestamp: new Date().toLocaleString('he-IL', { hour12: false })
                    };
                    const updated = [manualLead, ...leadsHistory];
                    setLeadsHistory(updated);
                    localStorage.setItem('clal_leads_history', JSON.stringify(updated));
                  }
                }}
                className="bg-blue-900 hover:bg-blue-800 text-white px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 border border-blue-700/50 cursor-pointer transition-all"
                title="הוספת פנייה יזומה באופן ידני"
              >
                <UserPlus size={14} />
                <span>הוספה ידנית</span>
              </button>

              <button 
                onClick={() => {
                  // Export leads as CSV
                  const headers = ['מזהה', 'שם מלא', 'טלפון', 'אימייל', 'מוצר מבוקש', 'הודעה', 'תאריך ושעה'];
                  const rows = leadsHistory.map(lead => [
                    lead.id || '',
                    lead.name,
                    lead.phone,
                    lead.email,
                    lead.loanType,
                    lead.message || '',
                    lead.timestamp || ''
                  ]);
                  const csvContent = "\uFEFF" + [
                    headers.join(','),
                    ...rows.map(row => row.map(val => `"${val.replace(/"/g, '""')}"`).join(','))
                  ].join('\n');
                  
                  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
                  const url = URL.createObjectURL(blob);
                  const link = document.createElement("a");
                  link.setAttribute("href", url);
                  link.setAttribute("download", `clal_leads_${new Date().toISOString().slice(0, 10)}.csv`);
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                }}
                className="bg-slate-800 hover:bg-slate-700 text-white px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 border border-slate-700 cursor-pointer transition-all"
                title="ייצוא כל רשימת הלקוחות לקובץ Excel/CSV"
              >
                <Download size={14} />
                <span>ייצוא ל-Excel</span>
              </button>

              <button 
                onClick={() => {
                  if (confirm('האם אתה בטוח שברצונך למחוק את כל הפניות? פעולה זו היא בלתי הפיכה.')) {
                    setLeadsHistory([]);
                    localStorage.removeItem('clal_leads_history');
                  }
                }}
                className="bg-red-950/60 hover:bg-red-900/80 text-red-200 px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 border border-red-900/50 cursor-pointer transition-all"
                title="איפוס ומחיקת כל הפניות ממאגר הדפדפן"
              >
                <Trash2 size={14} />
                <span>ניקוי הכל</span>
              </button>

              <button 
                onClick={() => {
                  if (confirm('האם להתנתק ולחסום מחדש את אפשרות העריכה?')) {
                    localStorage.removeItem('clal_is_admin_user');
                    setHasAdminAccess(false);
                    setIsEditingEnabled(false);
                    setIsAdminOpen(false);
                  }
                }}
                className="bg-red-950/40 hover:bg-red-900/60 text-red-200 px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 border border-red-900/30 cursor-pointer transition-all"
                title="התנתק ממצב מנהל וחסום עריכה"
              >
                <LogOut size={14} />
                <span>התנתקות</span>
              </button>

              <div className="w-px h-6 bg-slate-800 hidden sm:block"></div>

              <button 
                onClick={() => setIsAdminOpen(false)}
                className="bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white p-2 rounded-xl cursor-pointer transition-all"
                title="סגור לוח בקרה (ללא התנתקות)"
              >
                <X size={16} />
              </button>
            </div>
          </header>

          {/* Main Dashboard Workspace */}
          <main className="flex-1 p-4 sm:p-6 md:p-10 max-w-7xl mx-auto w-full space-y-8">
            
            {/* Unsaved custom images alert inside the dashboard */}
            {hasUnsavedLocalImages && (
              <div className="bg-gradient-to-r from-amber-950/40 to-yellow-950/30 border-2 border-amber-500/50 rounded-3xl p-6 text-right flex flex-col md:flex-row justify-between items-center gap-4 shadow-xl">
                <div className="flex items-start gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-400 flex items-center justify-center border border-amber-500/20 shrink-0">
                    ✨
                  </div>
                  <div>
                    <h4 className="font-extrabold text-amber-200 text-sm md:text-base">ישנן תמונות שהוחלפו ואינן שמורות לכולם</h4>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                      ביצעת שינויים בתמונות האתר בדפדפן הנוכחי שלך. על מנת ששינויים אלה יישמרו באופן קבוע בשרת ויוצגו לכל מי שנכנס לאתר (כולל לקוחות רגילים), עליך ללחוץ על הכפתור "שמור תמונות קבוע לכולם".
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 shrink-0">
                  <button
                    onClick={() => setHasUnsavedLocalImages(false)}
                    className="px-4 py-2 hover:bg-slate-800 text-slate-400 hover:text-white text-xs font-bold rounded-xl transition-all cursor-pointer border border-transparent hover:border-slate-700"
                  >
                    התעלם מהתראה זו
                  </button>
                  <button
                    onClick={handleSaveImagesToServer}
                    disabled={isSavingImages}
                    className={`px-5 py-2.5 text-xs font-black rounded-xl transition-all cursor-pointer shadow-md border flex items-center gap-1.5 ${
                      saveImagesStatus === 'success'
                        ? 'bg-emerald-600 border-emerald-500 text-white'
                        : saveImagesStatus === 'error'
                        ? 'bg-red-600 border-red-500 text-white'
                        : 'bg-amber-500 hover:bg-amber-400 border-amber-400 text-slate-950 font-black'
                    }`}
                  >
                    {isSavingImages ? (
                      <>
                        <span className="w-3.5 h-3.5 border-2 border-slate-950/30 border-t-slate-950 rounded-full animate-spin"></span>
                        <span>שומר בשרת...</span>
                      </>
                    ) : saveImagesStatus === 'success' ? (
                      <>
                        <Check size={14} strokeWidth={3} />
                        <span>נשמר בהצלחה!</span>
                      </>
                    ) : saveImagesStatus === 'error' ? (
                      <span>שגיאה בשמירה</span>
                    ) : (
                      <>
                        <span>שמור שינויים לכולם 💾</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* Stats Cards Row */}
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              
              <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-5 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-400 font-bold">סה"כ פניות במאגר</p>
                  <h3 className="text-3xl font-black text-white mt-1">{leadsHistory.length}</h3>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-blue-900/30 text-blue-400 flex items-center justify-center border border-blue-950">
                  <Users size={22} />
                </div>
              </div>

              <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-5 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-400 font-bold">הצטרפו היום</p>
                  <h3 className="text-3xl font-black text-[#9effb8] mt-1">
                    {leadsHistory.filter(l => l.timestamp?.includes(new Date().toLocaleDateString('he-IL'))).length}
                  </h3>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-emerald-950/30 text-emerald-400 flex items-center justify-center border border-emerald-950">
                  <Clock size={22} />
                </div>
              </div>

              <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-5 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-400 font-bold">משכנתאות והלוואות</p>
                  <h3 className="text-3xl font-black text-amber-400 mt-1">
                    {leadsHistory.filter(l => l.loanType.includes('משכנתא') || l.loanType.includes('הלוואה')).length}
                  </h3>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-amber-950/30 text-amber-400 flex items-center justify-center border border-amber-950">
                  <Calculator size={22} />
                </div>
              </div>

              <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-5 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-400 font-bold">מצב אבטחת מידע</p>
                  <h3 className="text-base font-black text-emerald-400 mt-1.5 flex items-center gap-1.5">
                    <span>עמידה בתקן</span>
                    <span className="bg-emerald-900/50 text-emerald-300 text-[9px] font-bold px-1.5 py-0.5 rounded border border-emerald-800">SSL</span>
                  </h3>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-emerald-950/30 text-emerald-400 flex items-center justify-center border border-emerald-950">
                  <Shield size={22} />
                </div>
              </div>

            </section>

            {/* Datatable & Search section */}
            <section className="bg-slate-900/40 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
              
              {/* Table search filter bar */}
              <div className="p-4 sm:p-6 border-b border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 bg-slate-950/40">
                <div>
                  <h4 className="font-extrabold text-white text-base">רשימת לקוחות ופניות שהתקבלו</h4>
                  <p className="text-xs text-slate-400 mt-0.5">סנן או חפש פניות לפי שם, טלפון, אימייל או סוג מוצר</p>
                </div>
                <div className="relative w-full md:w-80">
                  <input 
                    type="text" 
                    placeholder="חיפוש חופשי (לדוגמה: כהן)..."
                    value={adminSearch}
                    onChange={(e) => setAdminSearch(e.target.value)}
                    className="w-full bg-slate-950 text-white placeholder-slate-500 border border-slate-800 rounded-xl px-4 py-2.5 pl-10 text-xs focus:outline-none focus:border-[#9effb8] focus:ring-1 focus:ring-[#9effb8]"
                  />
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                </div>
              </div>

              {/* Responsive lead grid/table */}
              <div className="p-2 sm:p-4 overflow-x-auto">
                {leadsHistory.filter(lead => {
                  const query = adminSearch.toLowerCase().trim();
                  if (!query) return true;
                  return (
                    lead.name.toLowerCase().includes(query) ||
                    lead.phone.toLowerCase().includes(query) ||
                    lead.email.toLowerCase().includes(query) ||
                    lead.loanType.toLowerCase().includes(query) ||
                    (lead.message && lead.message.toLowerCase().includes(query))
                  );
                }).length === 0 ? (
                  <div className="py-16 text-center text-slate-500">
                    <p className="text-sm font-bold">לא נמצאו פניות העונות על סינון זה</p>
                    <p className="text-xs mt-1">נסו לחפש ביטוי אחר או הזינו פנייה ידנית לבדיקה.</p>
                  </div>
                ) : (
                  <div className="space-y-3 min-w-[700px] md:min-w-0">
                    {/* Header Row */}
                    <div className="grid grid-cols-12 gap-2 px-4 py-2 text-[11px] font-black text-slate-400 uppercase tracking-wider">
                      <div className="col-span-3">שם לקוח ופרטים</div>
                      <div className="col-span-2 text-center">טלפון</div>
                      <div className="col-span-2 text-center">מוצר מבוקש</div>
                      <div className="col-span-3">הודעה / בקשה</div>
                      <div className="col-span-1 text-center">זמן הגעה</div>
                      <div className="col-span-1 text-left">פעולות</div>
                    </div>

                    {/* Table Body */}
                    {leadsHistory.filter(lead => {
                      const query = adminSearch.toLowerCase().trim();
                      if (!query) return true;
                      return (
                        lead.name.toLowerCase().includes(query) ||
                        lead.phone.toLowerCase().includes(query) ||
                        lead.email.toLowerCase().includes(query) ||
                        lead.loanType.toLowerCase().includes(query) ||
                        (lead.message && lead.message.toLowerCase().includes(query))
                      );
                    }).map((lead) => (
                      <div 
                        key={lead.id} 
                        className="grid grid-cols-12 gap-2 bg-slate-950/50 border border-slate-800/80 hover:border-slate-700 hover:bg-slate-950 rounded-2xl px-4 py-3.5 items-center transition-all text-xs"
                      >
                        {/* Name and email */}
                        <div className="col-span-3 flex items-center gap-3">
                          <div className="w-9 h-9 bg-gradient-to-tr from-blue-900 to-indigo-900 text-white rounded-xl flex items-center justify-center font-bold text-xs border border-blue-700/50 shadow-inner">
                            {lead.name.slice(0, 2)}
                          </div>
                          <div className="truncate">
                            <p className="font-extrabold text-white truncate max-w-[150px]">{lead.name}</p>
                            <p className="text-[10px] text-slate-400 truncate max-w-[150px]">{lead.email || 'אין דואר אלקטרוני'}</p>
                          </div>
                        </div>

                        {/* Phone */}
                        <div className="col-span-2 text-center font-mono font-bold text-slate-300">
                          {lead.phone}
                        </div>

                        {/* Product type */}
                        <div className="col-span-2 text-center">
                          <span className="px-2.5 py-1 bg-blue-950 text-blue-300 border border-blue-900/50 font-extrabold rounded-lg text-[10px] tracking-tight">
                            {lead.loanType}
                          </span>
                        </div>

                        {/* Message */}
                        <div className="col-span-3 text-slate-400 italic line-clamp-2 leading-relaxed">
                          {lead.message || 'לא הוזנה הודעה נוספת'}
                        </div>

                        {/* Timestamp */}
                        <div className="col-span-1 text-center text-[10px] text-slate-400 font-mono leading-tight">
                          {lead.timestamp ? lead.timestamp.split(',')[0] : 'ללא תאריך'}
                          <span className="block text-slate-500 text-[9px]">{lead.timestamp ? lead.timestamp.split(',')[1] : ''}</span>
                        </div>

                        {/* Actions */}
                        <div className="col-span-1 flex items-center justify-end gap-1.5">
                          <a 
                            href={`https://wa.me/${lead.phone.replace(/\D/g, '').replace(/^0/, '972')}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 bg-emerald-950/50 hover:bg-emerald-900 text-emerald-400 hover:text-white rounded-lg transition-all border border-emerald-900/50 cursor-pointer"
                            title={`שלח הודעת WhatsApp ל-${lead.name}`}
                          >
                            <MessageCircle size={13} className="fill-current" />
                          </a>
                          <a 
                            href={`tel:${lead.phone}`}
                            className="p-1.5 bg-blue-950/50 hover:bg-blue-900 text-blue-400 hover:text-white rounded-lg transition-all border border-blue-900/50 cursor-pointer"
                            title={`חייג למספר ${lead.phone}`}
                          >
                            <Phone size={13} />
                          </a>
                          <button 
                            onClick={() => {
                              if (confirm(`האם למחוק את פנייתו של ${lead.name}?`)) {
                                const updated = leadsHistory.filter(l => l.id !== lead.id);
                                setLeadsHistory(updated);
                                localStorage.setItem('clal_leads_history', JSON.stringify(updated));
                              }
                            }}
                            className="p-1.5 bg-red-950/50 hover:bg-red-900 text-red-400 hover:text-white rounded-lg transition-all border border-red-900/50 cursor-pointer"
                            title="מחק פנייה"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>

                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Table footer info */}
              <div className="p-4 bg-slate-950/40 border-t border-slate-800 text-left text-[10px] text-slate-500">
                מעודכן בזמן אמת • המידע מאוחסן באופן מקומי ומאובטח בדפדפן
              </div>

            </section>

          </main>

        </div>
      )}



    </div>
  );
}
