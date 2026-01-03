import React, { useEffect, useState } from 'react';
import { DataService } from '../services/dataService';
import { Profile, SiteSettings } from '../types';
import { useNavigate } from 'react-router-dom';

export const Admin: React.FC = () => {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  
  // Edit State
  const [editingProfile, setEditingProfile] = useState<Profile | null>(null);
  const [activeTab, setActiveTab] = useState<'profiles' | 'settings'>('profiles');
  const [newProfile, setNewProfile] = useState<Omit<Profile, 'id'>>({ 
    name: '', 
    description: '', 
    imageUrl: '', 
    targetUrl: '', 
    isVip: false 
  });

  useEffect(() => {
    const loadData = () => {
      if (DataService.isAuthenticated()) {
        setIsAuthenticated(true);
        setProfiles(DataService.getProfiles());
        setSettings(DataService.getSettings());
      }
    };

    loadData();

    // Listen for updates to profiles or settings
    const handleUpdate = () => {
      loadData();
    };

    window.addEventListener('profilesUpdated', handleUpdate);
    window.addEventListener('settingsUpdated', handleUpdate);

    // Cleanup event listeners
    return () => {
      window.removeEventListener('profilesUpdated', handleUpdate);
      window.removeEventListener('settingsUpdated', handleUpdate);
    };
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (DataService.login(username, password)) {
      setIsAuthenticated(true);
      setProfiles(DataService.getProfiles());
      setSettings(DataService.getSettings());
    } else {
      alert("Hatalı kullanıcı adı veya şifre!");
    }
  };

  const handleLogout = () => {
    DataService.logout();
    setIsAuthenticated(false);
    navigate('/');
  };

  const handleProfileUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProfile) return;
    
    DataService.updateProfile(editingProfile);
    setEditingProfile(null);
  };

  const handleProfileCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const newProfileWithId: Profile = {
      ...newProfile,
      id: `profile-${Date.now()}`
    };
    
    const updatedProfiles = [...profiles, newProfileWithId];
    DataService.saveProfiles(updatedProfiles);
    setNewProfile({ 
      name: '', 
      description: '', 
      imageUrl: '', 
      targetUrl: '', 
      isVip: false 
    });
  };

  const handleProfileDelete = (id: string) => {
    if (window.confirm("Bu profili silmek istediğinizden emin misiniz?")) {
      const updatedProfiles = profiles.filter(profile => profile.id !== id);
      DataService.saveProfiles(updatedProfiles);
    }
  };

  const handleSettingsUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    DataService.saveSettings(settings);
    alert('Ayarlar kaydedildi.');
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && editingProfile) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditingProfile({ ...editingProfile, imageUrl: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleNewImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewProfile({ ...newProfile, imageUrl: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen" style={{background: '#841B2D url(/main_bg.png) fixed repeat 0 0'}}>
        <div id="content" className="max-w-[600px] mx-auto bg-white" style={{boxShadow: '0px 0px 10px 0px rgba(0,0,0,0.75)', border: '0', padding: '0 0 0.1rem 0'}}>
          <nav id="head-nav" className="p-0" style={{background: '#9C2542', boxShadow: '0px 0px 10px 0px rgba(0,0,0,0.75)', display: 'flex', flexDirection: 'column', margin: '0 -0.3rem'}}>
            <div id="site" className="p-0 m-2" style={{borderBottom: '1px solid #000000'}}>
              <h1 className="text-2xl font-bold m-0 p-0">
                <a href="#" className="no-underline text-white m-0 p-0" style={{textShadow: '0px 0px 3px #8f00c1, 0px 0px 1px #1fb5e3', fontSize: '2rem', color: '#ffffff', textDecoration: 'none'}}>
                  Admin Girişi
                </a>
              </h1>
            </div>
          </nav>
          
          <div className="p-8">
            <div className="bg-white p-8 rounded-lg border border-pink-100 shadow-xl w-full max-w-sm mx-auto">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Yönetici Girişi</h2>
              <form onSubmit={handleLogin} className="space-y-4">
                <input
                  type="text"
                  placeholder="Kullanıcı Adı (admin)"
                  className="w-full p-3 bg-gray-50 border border-gray-300 rounded text-gray-900 focus:border-pink-500 outline-none"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
                <input
                  type="password"
                  placeholder="Şifre (admin123)"
                  className="w-full p-3 bg-gray-50 border border-gray-300 rounded text-gray-900 focus:border-pink-500 outline-none"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button type="submit" className="w-full bg-pink-600 hover:bg-pink-700 text-white font-bold py-3 rounded transition shadow-md">
                  Giriş Yap
                </button>
              </form>
              <button onClick={() => navigate('/')} className="mt-4 text-gray-500 text-sm w-full text-center hover:text-gray-900">
                Siteye Dön
              </button>
            </div>
          </div>
          
          <nav id="footer-nav" className="p-1 m-0 mx-auto max-w-[600px]" style={{borderRadius: '0.2rem 0.2rem 0 0', backgroundColor: '#391721', display: 'flex', flexDirection: 'column', padding: '0.4rem', margin: '0 auto', color: '#FFFCE0', maxWidth: '600px'}}>
            <div className="text-center py-4">
              <p className="text-sm">© 2024 istanbul Escort - Tüm hakları saklıdır</p>
            </div>
          </nav>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{background: '#841B2D url(/main_bg.png) fixed repeat 0 0'}}>
      <div id="content" className="max-w-[600px] mx-auto bg-white" style={{boxShadow: '0px 0px 10px 0px rgba(0,0,0,0.75)', border: '0', padding: '0 0 0.1rem 0'}}>
        <nav id="head-nav" className="p-0" style={{background: '#9C2542', boxShadow: '0px 0px 10px 0px rgba(0,0,0,0.75)', display: 'flex', flexDirection: 'column', margin: '0 -0.3rem'}}>
          <div id="site" className="p-0 m-2" style={{borderBottom: '1px solid #000000'}}>
            <h1 className="text-2xl font-bold m-0 p-0">
              <a href="#" className="no-underline text-white m-0 p-0" style={{textShadow: '0px 0px 3px #8f00c1, 0px 0px 1px #1fb5e3', fontSize: '2rem', color: '#ffffff', textDecoration: 'none'}}>
                Admin Panel
              </a>
            </h1>
          </div>
        </nav>

        <div className="flex border-b border-gray-200 bg-white">
          <button 
            onClick={() => setActiveTab('profiles')}
            className={`flex-1 p-3 text-sm font-medium ${activeTab === 'profiles' ? 'text-pink-600 border-b-2 border-pink-500' : 'text-gray-500 hover:bg-gray-50'}`}
            style={{color: activeTab === 'profiles' ? '#ec4899' : '#6b7280', borderBottom: activeTab === 'profiles' ? '2px solid #ec4899' : 'none'}}
          >
            Profiller ({profiles.length})
          </button>
          <button 
            onClick={() => setActiveTab('settings')}
            className={`flex-1 p-3 text-sm font-medium ${activeTab === 'settings' ? 'text-pink-600 border-b-2 border-pink-500' : 'text-gray-500 hover:bg-gray-50'}`}
            style={{color: activeTab === 'settings' ? '#ec4899' : '#6b7280', borderBottom: activeTab === 'settings' ? '2px solid #ec4899' : 'none'}}
          >
            Site Ayarları
          </button>
        </div>

        <main className="p-4 max-w-4xl mx-auto">
          {activeTab === 'profiles' ? (
            <div className="space-y-6">
              {/* Create New Profile Form */}
              <div className="bg-white p-4 rounded border border-pink-100 shadow-sm">
                <h3 className="text-lg font-bold text-gray-900 mb-4 border-b border-gray-100 pb-2">Yeni Profil Oluştur</h3>
                <form onSubmit={handleProfileCreate} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">İsim</label>
                    <input 
                      className="w-full bg-gray-50 border border-gray-300 p-2 rounded text-gray-900 focus:border-pink-500" 
                      value={newProfile.name}
                      onChange={e => setNewProfile({...newProfile, name: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Açıklama</label>
                    <input 
                      className="w-full bg-gray-50 border border-gray-300 p-2 rounded text-gray-900 focus:border-pink-500" 
                      value={newProfile.description}
                      onChange={e => setNewProfile({...newProfile, description: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Hedef Link</label>
                    <input 
                      className="w-full bg-gray-50 border border-gray-300 p-2 rounded text-gray-900 focus:border-pink-500" 
                      value={newProfile.targetUrl}
                      onChange={e => setNewProfile({...newProfile, targetUrl: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">VIP Profil mi?</label>
                    <input 
                      type="checkbox"
                      className="w-5 h-5"
                      checked={newProfile.isVip}
                      onChange={e => setNewProfile({...newProfile, isVip: e.target.checked})}
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs text-gray-500 mb-1">Görsel Yükle (Veya URL)</label>
                    <input type="file" accept="image/*" onChange={handleNewImageUpload} className="mb-2 text-xs text-gray-500" />
                    <input 
                      className="w-full bg-gray-50 border border-gray-300 p-2 rounded text-gray-900 text-xs focus:border-pink-500" 
                      value={newProfile.imageUrl}
                      placeholder="https://..."
                      onChange={e => setNewProfile({...newProfile, imageUrl: e.target.value})}
                    />
                  </div>
                  
                  <div className="md:col-span-2 flex justify-end">
                    <button type="submit" className="bg-pink-600 hover:bg-pink-700 text-white font-bold py-2 px-6 rounded">
                      Profil Oluştur
                    </button>
                  </div>
                </form>
              </div>

               {/* Edit Modal / Form Overlay */}
               {editingProfile && (
                <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
                  <div className="bg-white w-full max-w-lg p-6 rounded-lg shadow-2xl max-h-[90vh] overflow-y-auto">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Profili Düzenle: {editingProfile.name}</h3>
                    <form onSubmit={handleProfileUpdate} className="space-y-4">
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">İsim</label>
                        <input 
                          className="w-full bg-gray-50 border border-gray-300 p-2 rounded text-gray-900 focus:border-pink-500" 
                          value={editingProfile.name}
                          onChange={e => setEditingProfile({...editingProfile, name: e.target.value})}
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Açıklama</label>
                        <input 
                          className="w-full bg-gray-50 border border-gray-300 p-2 rounded text-gray-900 focus:border-pink-500" 
                          value={editingProfile.description}
                          onChange={e => setEditingProfile({...editingProfile, description: e.target.value})}
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Hedef Link</label>
                        <input 
                          className="w-full bg-gray-50 border border-gray-300 p-2 rounded text-gray-900 focus:border-pink-500" 
                          value={editingProfile.targetUrl}
                          onChange={e => setEditingProfile({...editingProfile, targetUrl: e.target.value})}
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">VIP Profil mi?</label>
                        <input 
                          type="checkbox"
                          className="w-5 h-5"
                          checked={editingProfile.isVip}
                          onChange={e => setEditingProfile({...editingProfile, isVip: e.target.checked})}
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Görsel Yükle (Veya URL)</label>
                        <input type="file" accept="image/*" onChange={handleImageUpload} className="mb-2 text-xs text-gray-500" />
                        <input 
                          className="w-full bg-gray-50 border border-gray-300 p-2 rounded text-gray-900 text-xs focus:border-pink-500" 
                          value={editingProfile.imageUrl}
                          placeholder="https://..."
                          onChange={e => setEditingProfile({...editingProfile, imageUrl: e.target.value})}
                        />
                        <img src={editingProfile.imageUrl} alt="Preview" className="w-16 h-16 mt-2 object-cover border border-gray-300 rounded" />
                      </div>
                      
                      <div className="flex gap-2 mt-4">
                        <button type="submit" className="flex-1 bg-pink-600 hover:bg-pink-700 text-white font-bold py-2 rounded">Kaydet</button>
                        <button type="button" onClick={() => setEditingProfile(null)} className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 rounded">İptal</button>
                      </div>
                    </form>
                  </div>
                </div>
              )}

              {/* Profile List */}
              <div className="bg-white p-4 rounded border border-pink-100 shadow-sm">
                <h3 className="text-lg font-bold text-gray-900 mb-4 border-b border-gray-100 pb-2">Profiller</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {profiles.map((p, idx) => (
                    <div key={p.id} className="bg-white p-3 rounded flex flex-col gap-3 border border-pink-100 shadow-sm hover:shadow-md transition">
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-gray-400 w-6 font-mono">{idx + 1}</span>
                        <img src={p.imageUrl} alt="" className="w-10 h-10 object-cover rounded-full border border-gray-100" />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-bold text-sm text-gray-900 truncate">{p.name}</h4>
                          <p className="text-xs text-gray-500 truncate">{p.description}</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className={`text-xs px-2 py-1 rounded ${p.isVip ? 'bg-yellow-100 text-yellow-800' : 'bg-blue-100 text-blue-800'}`}>
                          {p.isVip ? 'VIP' : 'Standart'}
                        </span>
                        <div className="flex gap-1">
                          <button 
                            onClick={() => setEditingProfile(p)}
                            className="px-2 py-1 bg-pink-50 hover:bg-pink-500 hover:text-white text-pink-600 text-xs rounded transition"
                          >
                            Düzenle
                          </button>
                          <button 
                            onClick={() => handleProfileDelete(p.id)}
                            className="px-2 py-1 bg-red-50 hover:bg-red-500 hover:text-white text-red-600 text-xs rounded transition"
                          >
                            Sil
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSettingsUpdate} className="space-y-6">
              {settings && (
                <>
                  {/* Genel Ayarlar */}
                  <div className="bg-white p-4 rounded border border-pink-100 shadow-sm">
                    <h3 className="text-gray-900 font-bold mb-4 border-b border-gray-100 pb-2">Genel Ayarlar</h3>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Site Başlığı (Logo Metni)</label>
                        <input 
                          className="w-full bg-gray-50 border border-gray-300 p-2 rounded text-gray-900 focus:border-pink-500" 
                          value={settings.siteTitle}
                          onChange={e => setSettings({...settings, siteTitle: e.target.value})}
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Hero Alt Metin</label>
                        <input 
                          className="w-full bg-gray-50 border border-gray-300 p-2 rounded text-gray-900 focus:border-pink-500" 
                          value={settings.heroText}
                          onChange={e => setSettings({...settings, heroText: e.target.value})}
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Logo URL</label>
                        <input 
                          className="w-full bg-gray-50 border border-gray-300 p-2 rounded text-gray-900 text-xs focus:border-pink-500" 
                          value={settings.logoUrl || ''}
                          onChange={e => setSettings({...settings, logoUrl: e.target.value})}
                          placeholder="https://example.com/logo.png"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Favicon URL</label>
                        <input 
                          className="w-full bg-gray-50 border border-gray-300 p-2 rounded text-gray-900 text-xs focus:border-pink-500" 
                          value={settings.faviconUrl || ''}
                          onChange={e => setSettings({...settings, faviconUrl: e.target.value})}
                          placeholder="https://example.com/favicon.ico"
                        />
                      </div>
                    </div>
                  </div>

                  {/* SEO Ayarları */}
                  <div className="bg-white p-4 rounded border border-pink-100 shadow-sm">
                    <h3 className="text-gray-900 font-bold mb-4 border-b border-gray-100 pb-2">SEO Ayarları</h3>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Meta Title</label>
                        <input 
                          className="w-full bg-gray-50 border border-gray-300 p-2 rounded text-gray-900 focus:border-pink-500" 
                          value={settings.seoTitle}
                          onChange={e => setSettings({...settings, seoTitle: e.target.value})}
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Meta Description</label>
                        <textarea 
                          className="w-full bg-gray-50 border border-gray-300 p-2 rounded text-gray-900 h-24 focus:border-pink-500" 
                          value={settings.seoDescription}
                          onChange={e => setSettings({...settings, seoDescription: e.target.value})}
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Anahtar Kelimeler (virgülle ayrılmış)</label>
                        <input 
                          className="w-full bg-gray-50 border border-gray-300 p-2 rounded text-gray-900 focus:border-pink-500" 
                          value={settings.seoKeywords || ''}
                          onChange={e => setSettings({...settings, seoKeywords: e.target.value})}
                          placeholder="istanbul,escort,premium,profil"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Open Graph Görseli URL</label>
                        <input 
                          className="w-full bg-gray-50 border border-gray-300 p-2 rounded text-gray-900 text-xs focus:border-pink-500" 
                          value={settings.ogImage || ''}
                          onChange={e => setSettings({...settings, ogImage: e.target.value})}
                          placeholder="https://example.com/og-image.jpg"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Twitter Card Tipi</label>
                        <input 
                          className="w-full bg-gray-50 border border-gray-300 p-2 rounded text-gray-900 text-xs focus:border-pink-500" 
                          value={settings.twitterCard || ''}
                          onChange={e => setSettings({...settings, twitterCard: e.target.value})}
                          placeholder="summary, summary_large_image, etc."
                        />
                      </div>
                    </div>
                  </div>

                  {/* Tema ve Renk Ayarları */}
                  <div className="bg-white p-4 rounded border border-pink-100 shadow-sm">
                    <h3 className="text-gray-900 font-bold mb-4 border-b border-gray-100 pb-2">Tema ve Renk Ayarları</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Birincil Renk (örn: #ec4899)</label>
                        <input 
                          type="color"
                          className="w-full h-10 border border-gray-300 rounded" 
                          value={settings.primaryColor}
                          onChange={e => setSettings({...settings, primaryColor: e.target.value})}
                        />
                        <input
                          type="text"
                          className="w-full bg-gray-50 border border-gray-300 p-1 rounded text-xs mt-1 focus:border-pink-500" 
                          value={settings.primaryColor}
                          onChange={e => setSettings({...settings, primaryColor: e.target.value})}
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">İkincil Renk (örn: #db2777)</label>
                        <input 
                          type="color"
                          className="w-full h-10 border border-gray-300 rounded" 
                          value={settings.secondaryColor}
                          onChange={e => setSettings({...settings, secondaryColor: e.target.value})}
                        />
                        <input
                          type="text"
                          className="w-full bg-gray-50 border border-gray-300 p-1 rounded text-xs mt-1 focus:border-pink-500" 
                          value={settings.secondaryColor}
                          onChange={e => setSettings({...settings, secondaryColor: e.target.value})}
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Arka Plan Rengi (örn: #fdf2f8)</label>
                        <input 
                          type="color"
                          className="w-full h-10 border border-gray-300 rounded" 
                          value={settings.backgroundColor}
                          onChange={e => setSettings({...settings, backgroundColor: e.target.value})}
                        />
                        <input
                          type="text"
                          className="w-full bg-gray-50 border border-gray-300 p-1 rounded text-xs mt-1 focus:border-pink-500" 
                          value={settings.backgroundColor}
                          onChange={e => setSettings({...settings, backgroundColor: e.target.value})}
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Yazı Rengi (örn: #111827)</label>
                        <input 
                          type="color"
                          className="w-full h-10 border border-gray-300 rounded" 
                          value={settings.textColor}
                          onChange={e => setSettings({...settings, textColor: e.target.value})}
                        />
                        <input
                          type="text"
                          className="w-full bg-gray-50 border border-gray-300 p-1 rounded text-xs mt-1 focus:border-pink-500" 
                          value={settings.textColor}
                          onChange={e => setSettings({...settings, textColor: e.target.value})}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Layout Ayarları */}
                  <div className="bg-white p-4 rounded border border-pink-100 shadow-sm">
                    <h3 className="text-gray-900 font-bold mb-4 border-b border-gray-100 pb-2">Layout Ayarları</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">VIP Bölümünü Göster</label>
                        <input 
                          type="checkbox"
                          className="w-5 h-5"
                          checked={settings.showVipSection}
                          onChange={e => setSettings({...settings, showVipSection: e.target.checked})}
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">VIP Sütun Sayısı</label>
                        <input 
                          type="number"
                          min="1"
                          max="4"
                          className="w-full bg-gray-50 border border-gray-300 p-2 rounded text-gray-900 focus:border-pink-500" 
                          value={settings.vipColumns}
                          onChange={e => setSettings({...settings, vipColumns: parseInt(e.target.value) || 2})}
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Standart Sütun Sayısı</label>
                        <input 
                          type="number"
                          min="1"
                          max="6"
                          className="w-full bg-gray-50 border border-gray-300 p-2 rounded text-gray-900 focus:border-pink-500" 
                          value={settings.standardColumns}
                          onChange={e => setSettings({...settings, standardColumns: parseInt(e.target.value) || 5})}
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Kart Aralığı (px)</label>
                        <input 
                          type="number"
                          min="0"
                          max="10"
                          className="w-full bg-gray-50 border border-gray-300 p-2 rounded text-gray-900 focus:border-pink-500" 
                          value={settings.cardSpacing}
                          onChange={e => setSettings({...settings, cardSpacing: parseInt(e.target.value) || 3})}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Header Ayarları */}
                  <div className="bg-white p-4 rounded border border-pink-100 shadow-sm">
                    <h3 className="text-gray-900 font-bold mb-4 border-b border-gray-100 pb-2">Header Ayarları</h3>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Header'ı Göster</label>
                        <input 
                          type="checkbox"
                          className="w-5 h-5 mr-2"
                          checked={settings.showHeader}
                          onChange={e => setSettings({...settings, showHeader: e.target.checked})}
                        />
                        <span>Göster</span>
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Header Arka Plan Rengi (örn: from-pink-600 to-pink-500)</label>
                        <input 
                          className="w-full bg-gray-50 border border-gray-300 p-2 rounded text-gray-900 focus:border-pink-500" 
                          value={settings.headerBgColor}
                          onChange={e => setSettings({...settings, headerBgColor: e.target.value})}
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Header Yazı Rengi (örn: white)</label>
                        <input 
                          className="w-full bg-gray-50 border border-gray-300 p-2 rounded text-gray-900 focus:border-pink-500" 
                          value={settings.headerTextColor}
                          onChange={e => setSettings({...settings, headerTextColor: e.target.value})}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Footer Ayarları */}
                  <div className="bg-white p-4 rounded border border-pink-100 shadow-sm">
                    <h3 className="text-gray-900 font-bold mb-4 border-b border-gray-100 pb-2">Footer Ayarları</h3>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Footer'ı Göster</label>
                        <input 
                          type="checkbox"
                          className="w-5 h-5 mr-2"
                          checked={settings.showFooter}
                          onChange={e => setSettings({...settings, showFooter: e.target.checked})}
                        />
                        <span>Göster</span>
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Footer Arka Plan Rengi (örn: from-pink-600 to-pink-500)</label>
                        <input 
                          className="w-full bg-gray-50 border border-gray-300 p-2 rounded text-gray-900 focus:border-pink-500" 
                          value={settings.footerBgColor}
                          onChange={e => setSettings({...settings, footerBgColor: e.target.value})}
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Footer Yazı Rengi (örn: pink-100)</label>
                        <input 
                          className="w-full bg-gray-50 border border-gray-300 p-2 rounded text-gray-900 focus:border-pink-500" 
                          value={settings.footerTextColor}
                          onChange={e => setSettings({...settings, footerTextColor: e.target.value})}
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Özel Footer İçeriği (HTML Kullanılabilir)</label>
                        <textarea 
                          className="w-full bg-gray-50 border border-gray-300 p-2 rounded text-gray-900 h-28 text-xs font-mono focus:border-pink-500" 
                          value={settings.customFooter || ''}
                          onChange={e => setSettings({...settings, customFooter: e.target.value})}
                        />
                      </div>
                    </div>
                  </div>

                  {/* İçerik Ayarları */}
                  <div className="bg-white p-4 rounded border border-pink-100 shadow-sm">
                    <h3 className="text-gray-900 font-bold mb-4 border-b border-gray-100 pb-2">İçerik Ayarları</h3>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Hero Bölümünü Göster</label>
                        <input 
                          type="checkbox"
                          className="w-5 h-5 mr-2"
                          checked={settings.showHeroSection}
                          onChange={e => setSettings({...settings, showHeroSection: e.target.checked})}
                        />
                        <span>Göster</span>
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Hero Arka Plan Rengi</label>
                        <input 
                          className="w-full bg-gray-50 border border-gray-300 p-2 rounded text-gray-900 focus:border-pink-500" 
                          value={settings.heroBgColor}
                          onChange={e => setSettings({...settings, heroBgColor: e.target.value})}
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Hero Yazı Rengi</label>
                        <input 
                          className="w-full bg-gray-50 border border-gray-300 p-2 rounded text-gray-900 focus:border-pink-500" 
                          value={settings.heroTextColor}
                          onChange={e => setSettings({...settings, heroTextColor: e.target.value})}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Profil Kartı Ayarları */}
                  <div className="bg-white p-4 rounded border border-pink-100 shadow-sm">
                    <h3 className="text-gray-900 font-bold mb-4 border-b border-gray-100 pb-2">Profil Kartı Ayarları</h3>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Profil Rozetlerini Göster</label>
                        <input 
                          type="checkbox"
                          className="w-5 h-5 mr-2"
                          checked={settings.showProfileBadges}
                          onChange={e => setSettings({...settings, showProfileBadges: e.target.checked})}
                        />
                        <span>Göster</span>
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Profil Açıklamalarını Göster</label>
                        <input 
                          type="checkbox"
                          className="w-5 h-5 mr-2"
                          checked={settings.showProfileDescriptions}
                          onChange={e => setSettings({...settings, showProfileDescriptions: e.target.checked})}
                        />
                        <span>Göster</span>
                      </div>
                    </div>
                  </div>

                  {/* Ekstra Ayarlar */}
                  <div className="bg-white p-4 rounded border border-pink-100 shadow-sm">
                    <h3 className="text-gray-900 font-bold mb-4 border-b border-gray-100 pb-2">Ekstra Ayarlar</h3>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Bakım Modu</label>
                        <input 
                          type="checkbox"
                          className="w-5 h-5 mr-2"
                          checked={settings.maintenanceMode}
                          onChange={e => setSettings({...settings, maintenanceMode: e.target.checked})}
                        />
                        <span>Aktif</span>
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Google Analytics ID</label>
                        <input 
                          className="w-full bg-gray-50 border border-gray-300 p-2 rounded text-gray-900 text-xs focus:border-pink-500" 
                          value={settings.googleAnalyticsId || ''}
                          onChange={e => setSettings({...settings, googleAnalyticsId: e.target.value})}
                          placeholder="G-XXXXXXXXXX"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">İletişim E-postası</label>
                        <input 
                          type="email"
                          className="w-full bg-gray-50 border border-gray-300 p-2 rounded text-gray-900 text-xs focus:border-pink-500" 
                          value={settings.contactEmail || ''}
                          onChange={e => setSettings({...settings, contactEmail: e.target.value})}
                          placeholder="info@example.com"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Özel CSS (HTML head kısmında)</label>
                        <textarea 
                          className="w-full bg-gray-50 border border-gray-300 p-2 rounded text-gray-900 h-24 text-xs font-mono focus:border-pink-500" 
                          value={settings.customCss || ''}
                          onChange={e => setSettings({...settings, customCss: e.target.value})}
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Özel JavaScript (body sonunda)</label>
                        <textarea 
                          className="w-full bg-gray-50 border border-gray-300 p-2 rounded text-gray-900 h-24 text-xs font-mono focus:border-pink-500" 
                          value={settings.customJs || ''}
                          onChange={e => setSettings({...settings, customJs: e.target.value})}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Sosyal Medya Bağlantıları */}
                  <div className="bg-white p-4 rounded border border-pink-100 shadow-sm">
                    <h3 className="text-gray-900 font-bold mb-4 border-b border-gray-100 pb-2">Sosyal Medya Bağlantıları</h3>
                    {settings.socialLinks?.map((link, i) => (
                      <div key={i} className="mb-3 grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-xs text-gray-500 mb-1">Platform Adı</label>
                          <input 
                            className="w-full bg-gray-50 border border-gray-300 p-2 rounded text-gray-900 text-xs focus:border-pink-500" 
                            value={link.name}
                            onChange={e => {
                              const newSocialLinks = [...(settings.socialLinks || [])];
                              newSocialLinks[i] = { ...newSocialLinks[i], name: e.target.value };
                              setSettings({...settings, socialLinks: newSocialLinks});
                            }}
                            placeholder="Instagram, Facebook, etc."
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-gray-500 mb-1">URL</label>
                          <input 
                            className="w-full bg-gray-50 border border-gray-300 p-2 rounded text-gray-900 text-xs focus:border-pink-500" 
                            value={link.url}
                            onChange={e => {
                              const newSocialLinks = [...(settings.socialLinks || [])];
                              newSocialLinks[i] = { ...newSocialLinks[i], url: e.target.value };
                              setSettings({...settings, socialLinks: newSocialLinks});
                            }}
                            placeholder="https://instagram.com/example"
                          />
                        </div>
                      </div>
                    ))}
                    <button 
                      type="button"
                      className="text-sm text-pink-600 hover:text-pink-800"
                      onClick={() => {
                        const newSocialLinks = settings.socialLinks ? 
                          [...settings.socialLinks, { name: '', url: '' }] : 
                          [{ name: '', url: '' }];
                        setSettings({...settings, socialLinks: newSocialLinks});
                      }}
                    >
                      + Yeni Sosyal Medya Bağlantısı Ekle
                    </button>
                  </div>

                  {/* Gizlilik ve Hukuki Metinler */}
                  <div className="bg-white p-4 rounded border border-pink-100 shadow-sm">
                    <h3 className="text-gray-900 font-bold mb-4 border-b border-gray-100 pb-2">Gizlilik ve Hukuki Metinler</h3>
                    <div className="space-y-3">
                      <div className="flex items-center">
                        <input 
                          type="checkbox"
                          className="w-5 h-5 mr-2"
                          checked={settings.showPrivacyPolicy}
                          onChange={e => setSettings({...settings, showPrivacyPolicy: e.target.checked})}
                        />
                        <label className="text-xs text-gray-500">Gizlilik Politikası Göster</label>
                      </div>
                      <div className="flex items-center">
                        <input 
                          type="checkbox"
                          className="w-5 h-5 mr-2"
                          checked={settings.showTermsOfService}
                          onChange={e => setSettings({...settings, showTermsOfService: e.target.checked})}
                        />
                        <label className="text-xs text-gray-500">Kullanım Şartları Göster</label>
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Gizlilik Politikası İçeriği (HTML Kullanılabilir)</label>
                        <textarea 
                          className="w-full bg-gray-50 border border-gray-300 p-2 rounded text-gray-900 h-32 text-xs font-mono focus:border-pink-500" 
                          value={settings.privacyPolicyContent || ''}
                          onChange={e => setSettings({...settings, privacyPolicyContent: e.target.value})}
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Kullanım Şartları İçeriği (HTML Kullanılabilir)</label>
                        <textarea 
                          className="w-full bg-gray-50 border border-gray-300 p-2 rounded text-gray-900 h-32 text-xs font-mono focus:border-pink-500" 
                          value={settings.termsOfServiceContent || ''}
                          onChange={e => setSettings({...settings, termsOfServiceContent: e.target.value})}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Arama ve Filtreleme Ayarları */}
                  <div className="bg-white p-4 rounded border border-pink-100 shadow-sm">
                    <h3 className="text-gray-900 font-bold mb-4 border-b border-gray-100 pb-2">Arama ve Filtreleme Ayarları</h3>
                    <div className="space-y-3">
                      <div className="flex items-center">
                        <input 
                          type="checkbox"
                          className="w-5 h-5 mr-2"
                          checked={settings.enableSearch}
                          onChange={e => setSettings({...settings, enableSearch: e.target.checked})}
                        />
                        <label className="text-xs text-gray-500">Arama Özelliğini Etkinleştir</label>
                      </div>
                      <div className="flex items-center">
                        <input 
                          type="checkbox"
                          className="w-5 h-5 mr-2"
                          checked={settings.enableFilters}
                          onChange={e => setSettings({...settings, enableFilters: e.target.checked})}
                        />
                        <label className="text-xs text-gray-500">Filtreleme Özelliğini Etkinleştir</label>
                      </div>
                      <div className="flex items-center">
                        <input 
                          type="checkbox"
                          className="w-5 h-5 mr-2"
                          checked={settings.enableSorting}
                          onChange={e => setSettings({...settings, enableSorting: e.target.checked})}
                        />
                        <label className="text-xs text-gray-500">Sıralama Özelliğini Etkinleştir</label>
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Sayfa Başına Maksimum Profil</label>
                        <input 
                          type="number"
                          min="10"
                          max="200"
                          className="w-full bg-gray-50 border border-gray-300 p-2 rounded text-gray-900 focus:border-pink-500" 
                          value={settings.maxProfilesPerPage || 100}
                          onChange={e => setSettings({...settings, maxProfilesPerPage: parseInt(e.target.value) || 100})}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Footer Metinleri */}
                  <div className="bg-white p-4 rounded border border-pink-100 shadow-sm">
                    <h3 className="text-gray-900 font-bold mb-4 border-b border-gray-100 pb-2">Footer Metinleri</h3>
                    {settings.footerContent.map((f, i) => (
                      <div key={f.id} className="mb-4">
                        <label className="block text-xs text-gray-500 mb-1">Paragraf {i + 1} (HTML Kullanılabilir)</label>
                        <textarea 
                          className="w-full bg-gray-50 border border-gray-300 p-2 rounded text-gray-900 h-28 text-xs font-mono focus:border-pink-500" 
                          value={f.content}
                          onChange={e => {
                             const newFooter = [...settings.footerContent];
                             newFooter[i] = { ...newFooter[i], content: e.target.value };
                             setSettings({...settings, footerContent: newFooter});
                          }}
                        />
                      </div>
                    ))}
                  </div>

                  <button type="submit" className="w-full bg-pink-600 hover:bg-pink-700 text-white font-bold py-3 rounded sticky bottom-4 shadow-xl">
                    Ayarları Kaydet
                  </button>
                </>
              )}
            </form>
          )}
        </main>
        
        <nav id="footer-nav" className="p-1 m-0 mx-auto max-w-[600px]" style={{borderRadius: '0.2rem 0.2rem 0 0', backgroundColor: '#391721', display: 'flex', flexDirection: 'column', padding: '0.4rem', margin: '0 auto', color: '#FFFCE0', maxWidth: '600px'}}>
          <div className="text-center py-4">
            <p className="text-sm">© 2024 istanbul Escort - Tüm hakları saklıdır</p>
          </div>
        </nav>
      </div>
    </div>
  );
};