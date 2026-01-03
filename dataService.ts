import { Profile, SiteSettings, DEFAULT_SETTINGS } from '../types';

const STORAGE_KEYS = {
  PROFILES: 'app_profiles',
  SETTINGS: 'app_settings',
  AUTH: 'app_auth_token'
};

// Generate initial dummy data with personalized names
const generateInitialProfiles = (): Profile[] => {
  const profiles: Profile[] = [];
  
  // More personalized names for VIP profiles
  const vipNames = [
    "İstanbul Cansu", "Ankara Elif", "İzmir Zeynep", "Bursa Bengisu", "Antalya Ece",
    "Adana Merve", "Gaziantep Tuğba", "Konya Sibel", "Samsun Nazlı", "Trabzon Derya",
    "Erzurum Aslı", "Diyarbakır Gamze", "Mersin Eylül", "Kocaeli Zeynep", "Denizli Tuana",
    "Muğla Aysun", "Kayseri Filiz", "Sivas Mine"
  ];
  
  // More personalized names for standard profiles
  const standardNames = [
    "Ayşe Nur", "Fatma Zehra", "Elifnaz Ak", "Ecrin Yılmaz", "Zeynepnaz Demir",
    "Hiranur Öztürk", "Gözde Kaya", "Beyza Aktaş", "Zehra Polat", "Meryem Çelik",
    "Selin Akkaya", "Ebru Güneş", "Derya Aslan", "Tuana Yıldız", "Sibel Koç",
    "Gamze Özer", "Tuğba Gök", "Mine Karagöz", "Nazlı Kılıç", "Dilara Şahin",
    "Aslıhan Can", "Ecem Başbakan", "Eylül Tekin", "Filiz Aksu", "Mine Alnıaçık",
    "Tuana Yılmaz", "Aysun Demir", "Elifnaz Aktaş", "Zehra Yıldız", "Merve Kaya",
    "Bengisu Çelik", "Cansu Öztürk", "Ece Polat", "Nazlı Ak", "Derya Yılmaz",
    "Gözde Demir", "Beyza Karagöz", "Zeynepnaz Gök", "Hiranur Aksu", "Ayşe Tekin",
    "Fatma Mine", "Elif Aslan", "Ecrin Şahin", "Zeynep Can", "Sibel Başkan",
    "Gözde Aktaş", "Tuana Yıldız", "Meryem Kaya", "Selin Çelik", "Ebru Öztürk",
    "Derya Polat", "Tuğba Ak", "Mine Yılmaz", "Nazlı Karagöz", "Dilara Gök",
    "Aslıhan Tekin", "Ecem Aksu", "Eylül Şahin", "Filiz Can", "Mine Başkan",
    "Tuana Ak", "Aysun Yılmaz", "Elifnaz Kaya", "Zehra Çelik", "Merve Öztürk",
    "Bengisu Polat", "Cansu Ak", "Ece Yıldız", "Nazlı Kaya", "Derya Çelik"
  ];

  // First 18 profiles are VIP
  for (let i = 0; i < 18; i++) {
    profiles.push({
      id: `vip-${i}`,
      name: vipNames[i] || `VIP Model ${i + 1}`,
      description: "VIP Model",
      imageUrl: `https://picsum.photos/seed/${i + 145}/100/100`,
      targetUrl: "https://google.com",
      isVip: true
    });
  }

  // Next 60 profiles are standard
  for (let i = 0; i < 60; i++) {
    profiles.push({
      id: `std-${i}`,
      name: standardNames[i] || `Model ${i + 1}`,
      description: "Model",
      imageUrl: `https://picsum.photos/seed/${i + 200}/100/100`,
      targetUrl: "https://google.com",
      isVip: false
    });
  }
  
  return profiles;
};

export const DataService = {
  getProfiles: (): Profile[] => {
    const stored = localStorage.getItem(STORAGE_KEYS.PROFILES);
    if (!stored) {
      const initial = generateInitialProfiles();
      localStorage.setItem(STORAGE_KEYS.PROFILES, JSON.stringify(initial));
      return initial;
    }
    return JSON.parse(stored);
  },

  saveProfiles: (profiles: Profile[]) => {
    localStorage.setItem(STORAGE_KEYS.PROFILES, JSON.stringify(profiles));
    // Force refresh of all pages that might be using this data
    window.dispatchEvent(new CustomEvent('profilesUpdated'));
  },

  updateProfile: (updatedProfile: Profile) => {
    const profiles = DataService.getProfiles();
    const index = profiles.findIndex(p => p.id === updatedProfile.id);
    if (index !== -1) {
      profiles[index] = updatedProfile;
      DataService.saveProfiles(profiles);
    }
  },

  getSettings: (): SiteSettings => {
    const stored = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    if (!stored) {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(DEFAULT_SETTINGS));
      return DEFAULT_SETTINGS;
    }
    return JSON.parse(stored);
  },

  saveSettings: (settings: SiteSettings) => {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
    // Force refresh of all pages that might be using this data
    window.dispatchEvent(new CustomEvent('settingsUpdated'));
  },

  // Simple auth simulation
  login: (username: string, pass: string): boolean => {
    // Hardcoded for demo purposes
    if (username === 'admin' && pass === 'admin123') {
      localStorage.setItem(STORAGE_KEYS.AUTH, 'true');
      return true;
    }
    return false;
  },

  isAuthenticated: (): boolean => {
    return localStorage.getItem(STORAGE_KEYS.AUTH) === 'true';
  },

  logout: () => {
    localStorage.removeItem(STORAGE_KEYS.AUTH);
  }
};