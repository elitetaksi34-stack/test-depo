export interface Profile {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  targetUrl: string;
  isVip: boolean; // First 18 are VIP now
}

export interface SiteSettings {
  siteTitle: string;
  heroText: string;
  footerContent: FooterSection[];
  seoTitle: string;
  seoDescription: string;
  
  // Theme and Styling
  primaryColor: string;
  secondaryColor: string;
  backgroundColor: string;
  textColor: string;
  
  // Layout Settings
  showVipSection: boolean;
  vipColumns: number;
  standardColumns: number;
  cardSpacing: number;
  
  // Header Settings
  showHeader: boolean;
  headerBgColor: string;
  headerTextColor: string;
  
  // Footer Settings
  showFooter: boolean;
  footerBgColor: string;
  footerTextColor: string;
  
  // Content Settings
  showHeroSection: boolean;
  heroBgColor: string;
  heroTextColor: string;
  
  // Profile Card Settings
  showProfileBadges: boolean;
  showProfileDescriptions: boolean;
  
  // Additional Settings
  googleAnalyticsId?: string;
  customCss?: string;
  customJs?: string;
  maintenanceMode: boolean;
  contactEmail?: string;
  socialLinks?: SocialLink[];
  customFooter?: string;
  logoUrl?: string;
  faviconUrl?: string;
  
  // SEO & Meta Settings
  seoKeywords?: string;
  ogImage?: string;
  twitterCard?: string;
  
  // Privacy & Legal
  showPrivacyPolicy: boolean;
  showTermsOfService: boolean;
  privacyPolicyContent?: string;
  termsOfServiceContent?: string;
  
  // Additional Features
  enableSearch: boolean;
  enableFilters: boolean;
  enableSorting: boolean;
  maxProfilesPerPage?: number;
  
  // SEO Features
  longTailKeywords?: string[];
}

export interface FooterSection {
  id: string;
  content: string; // HTML allowed for links
}

export interface SocialLink {
  name: string;
  url: string;
  icon?: string; // Optional icon class or emoji
}

export const DEFAULT_SETTINGS: SiteSettings = {
  siteTitle: "istanbul Escort",
  heroText: "Tüm istanbul Escort Bayanlar Burada",
  seoTitle: "istanbul Escort - En Seçkin Bayanlar",
  seoDescription: "Tüm istanbul Escort Bayanlar Burada",
  footerContent: [
    {
      id: 'seo-1',
      content: "<h4 class='font-bold text-gray-900 mb-2'>İstanbul Escort Bayanlar</h4>Tüm İstanbul Escort bayanlar burada. Şehrin en güzel ve profesyonel bayanları sadece bu platformda. <a href='https://superset1.com/' target='_blank' rel='nofollow noopener' class='text-pink-600 font-semibold hover:underline'>İstanbul Escort Sitesi</a> olarak hizmetinizdeyiz."
    },
    {
      id: 'seo-2',
      content: "<h4 class='font-bold text-gray-900 mb-2'>En Seçkin Escort Bayanlar</h4>İstanbul'da bulunan tüm escort bayanlar bu platformda yer almaktadır. Her türlü tercihe uygun, profesyonel ve deneyimli bayanlarla hizmetinizdeyiz. <a href='https://superset1.com/' target='_blank' rel='nofollow noopener' class='text-pink-600 font-semibold hover:underline'>Escort Bayanlar</a> ile tanışmak için sadece tıklayın."
    },
    {
      id: 'seo-3',
      content: "<h4 class='font-bold text-gray-900 mb-2'>Güvenli ve Anonim Hizmet</h4>Kullanıcı gizliliği ve güvenliği platformumuzun önceliğidir. Tüm escort bayanlarla güvenli ve anonim şekilde bağlantı kurabilirsiniz. Sitemizdeki içerikler, <a href='https://www.kvkk.gov.tr' target='_blank' rel='nofollow noopener' class='text-pink-600 font-semibold hover:underline'>Kişisel Verilerin Korunması</a> kanunlarına tam uyumluluk gösterir."
    },
    {
      id: 'seo-4',
      content: "Bu site sadece 18 yaş ve üstü yetişkin kullanıcılara yönelik hizmet sunmaktadır. Sitede yer alan escort bayanlar bağımsız çalışmakta olup, kendi hizmetlerinden sorumludur. Tüm hakları saklıdır © 2024 İstanbul Escort."
    },
    {
      id: 'seo-5',
      content: "<h4 class='font-bold text-gray-900 mb-2'>Bölge Bazında Escort Hizmeti</h4>İstanbul'un tüm semtlerinde bulunan escort bayanlarla tanışmak için platformumuzu kullanabilirsiniz. Beşiktaş, Kadıköy, Şişli, Taksim ve daha birçok semtte hizmet veren bayanlarla bağlantı kurabilirsiniz."
    },
    {
      id: 'seo-6',
      content: "<h4 class='font-bold text-gray-900 mb-2'>VIP Escort Bayanlar</h4>Özel istekleriniz ve yüksek standartlarda hizmet almak istiyorsanız VIP escort bayanlarımız size en uygun şekilde hizmet sunmaktadır. Tercihinize göre randevu alabilirsiniz."
    }
  ],
  
  // Theme and Styling
  primaryColor: '#ec4899', // pink-500
  secondaryColor: '#db2777', // pink-600
  backgroundColor: '#fdf2f8', // pink-50
  textColor: '#111827',
  
  // Layout Settings
  showVipSection: true,
  vipColumns: 2,
  standardColumns: 5,
  cardSpacing: 3,
  
  // Header Settings
  showHeader: true,
  headerBgColor: 'from-pink-600 to-pink-500',
  headerTextColor: 'white',
  
  // Footer Settings
  showFooter: true,
  footerBgColor: 'from-pink-600 to-pink-500',
  footerTextColor: 'pink-100',
  
  // Content Settings
  showHeroSection: true,
  heroBgColor: 'transparent',
  heroTextColor: 'white',
  
  // Profile Card Settings
  showProfileBadges: true,
  showProfileDescriptions: true,
  
  // Additional Settings
  googleAnalyticsId: undefined,
  customCss: undefined,
  customJs: undefined,
  maintenanceMode: false,
  contactEmail: undefined,
  socialLinks: undefined,
  customFooter: undefined,
  logoUrl: undefined,
  faviconUrl: undefined,
  
  // SEO & Meta Settings
  seoKeywords: "istanbul escort, escort bayan, istanbul escort bayanlar, türk escort, istanbul escort siteleri",
  ogImage: "/main_bg.png",
  twitterCard: "summary",
  
  // Privacy & Legal
  showPrivacyPolicy: true,
  showTermsOfService: true,
  privacyPolicyContent: "", // Will be populated with default content
  termsOfServiceContent: "", // Will be populated with default content
  
  // Additional Features
  enableSearch: true,
  enableFilters: true,
  enableSorting: true,
  maxProfilesPerPage: 100,
  
  // SEO Features
  longTailKeywords: [
    "istanbul escort",
    "escort istanbul",
    "istanbul escorts",
    "escorts in istanbul",
    "istanbul escorted",
    "escorts istanbul",
    "istanbul trans escort",
    "travesti escort istanbul",
    "istanbul escort bayan",
    "istanbul shemale escort",
    "shemale escort istanbul",
    "escort in istanbul",
    "trans escort istanbul",
    "ts escort istanbul",
    "istanbul escort bayanlar",
    "istanbul escort news",
    "escort news istanbul",
    "gay escort istanbul",
    "istanbul travesti escort",
    "ts escorts istanbul",
    "escort girl istanbul",
    "escort girls istanbul",
    "istanbul escort agency",
    "istanbul gay escort",
    "istanbul shemale escorts"
  ]
};