import React, { useEffect, useState } from 'react';
import { DataService } from '../services/dataService';
import { Profile, SiteSettings } from '../types';
import { ProfileCard } from '../components/ProfileCard';
import { Seo } from '../components/Seo';

export const Home: React.FC = () => {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [settings, setSettings] = useState<SiteSettings | null>(null);

  useEffect(() => {
    const loadData = () => {
      setProfiles(DataService.getProfiles());
      setSettings(DataService.getSettings());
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

  if (!settings) return <div className="min-h-screen bg-gray-50 text-gray-700 flex items-center justify-center font-sans">Yükleniyor...</div>;

  // Split profiles based on requirements
  // Updated to show VIP profiles in 2 columns instead of 3
  const topProfiles = profiles.filter(p => p.isVip); // All VIP profiles
  const standardProfiles = profiles.filter(p => !p.isVip); // All standard profiles

  return (
    <div className="min-h-screen" style={{background: '#841B2D url(/main_bg.png) fixed repeat 0 0'}}>
      <div id="content" className="max-w-[600px] mx-auto bg-white" style={{boxShadow: '0px 0px 10px 0px rgba(0,0,0,0.75)', border: '0', padding: '0 0 0.1rem 0'}}>
        {/* Header - Similar to the provided HTML */}
        <nav id="head-nav" className="p-0" style={{background: '#9C2542', boxShadow: '0px 0px 10px 0px rgba(0,0,0,0.75)', display: 'flex', flexDirection: 'column', margin: '0 -0.3rem'}}>
          <div id="site" className="p-0 m-2" style={{borderBottom: '1px solid #000000'}}>
            <h1 className="text-2xl font-bold m-0 p-0">
              <a href="#" className="no-underline text-white m-0 p-0" style={{textShadow: '0px 0px 3px #8f00c1, 0px 0px 1px #1fb5e3', fontSize: '2rem', color: '#ffffff', textDecoration: 'none'}}>
                {settings.siteTitle}
              </a>
            </h1>
          </div>
        </nav>

        <main className="p-3">
          {/* Premium Section - Using the style from provided HTML */}
          {settings.showVipSection && (
            <section className="p-0 m-0">
              <div className="section-title m-1 p-0" style={{margin: '0.4rem'}}>
                <h1 className="text-base m-0 p-0" style={{fontSize: '1.3rem'}}>VIP Escortlar</h1>
              </div>
              <div id="reks" className="p-0 m-0" style={{margin: '0.3rem'}}>
                <ul className="p-0 m-0" style={{display: 'flex', justifyContent: 'space-between', padding: '0', margin: '0', flexWrap: 'wrap'}}>
                  {topProfiles.map(p => (
                    <li key={p.id} className="text-center list-none inline-block m-[0.1rem_0_0.3rem_0] p-0" style={{textAlign: 'center', listStyle: 'none', display: 'inline-block', width: 'calc((100% / 2) - 0.4rem)', margin: '0.1rem 0 0.3rem 0', boxShadow: '0 0 5px 2px #082100'}}>
                      <a href={p.targetUrl} className="no-underline p-0 m-0" style={{textDecoration: 'none'}}>
                        <div className="girl_name block p-0 m-0 font-bold" style={{display: 'block', padding: '0.2rem', textShadow: '0px 0px 3px #8f00c1, 0px 0px 1px #444444', backgroundColor: '#ca2f2f', color: '#FFFFFF', fontWeight: 'bold'}}>
                          {p.name}
                        </div>
                        <div className="region block p-0 m-0" style={{display: 'block', padding: '0.2rem', textShadow: '0px 0px 3px #8f00c1, 0px 0px 1px #444444', backgroundColor: '#843F5B', color: '#FFFFFF'}}>
                          VIP
                        </div>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}

          {/* Standard Section - Using the style from provided HTML */}
          <section className="p-0 m-0">
            <div className="section-title m-1 p-0" style={{margin: '0.4rem'}}>
              <h1 className="text-base m-0 p-0" style={{fontSize: '1.3rem'}}>Standart Escortlar</h1>
            </div>
            <div id="oyaya" className="p-0 m-0" style={{margin: '0.4rem'}}>
              <ul className="p-0 m-0 flex flex-wrap justify-between" style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', padding: '0', margin: '0'}}>
                {standardProfiles.map(p => (
                  <li key={p.id} className="text-center list-none inline-block p-0 m-[0.1rem_0_0.3rem_0]" style={{textAlign: 'center', listStyle: 'none', display: 'inline-block', width: 'calc((100% / 2) - 0.4rem)', margin: '0.1rem 0 0.3rem 0', boxShadow: '0 2px 3px #ff8700'}}>
                    <a href={p.targetUrl} className="no-underline w-full p-0 m-0" style={{textDecoration: 'none', width: '100%'}}>
                      <div className="girl_name block p-0 m-0 font-bold" style={{display: 'block', padding: '0.2rem', textShadow: '1px 1px 1px #743600', backgroundColor: '#2e3b4e', color: '#FFFCE0', fontWeight: 'bold'}}>
                        {p.name}
                      </div>
                      <div className="region block p-0 m-0" style={{display: 'block', padding: '0.2rem', textShadow: '0px 0px 2px #744600', color: '#FFFCE0', backgroundColor: 'transparent'}}>
                        Standart
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </main>

        {/* Footer - Similar to the provided HTML */}
        <nav id="footer-nav" className="p-1 m-0 mx-auto max-w-[600px]" style={{borderRadius: '0.2rem 0.2rem 0 0', backgroundColor: '#391721', display: 'flex', flexDirection: 'column', padding: '0.4rem', margin: '0 auto', color: '#FFFCE0', maxWidth: '600px'}}>
          <div className="sayfas p-2 m-2" style={{padding: '0.4rem', margin: '0.4rem', backgroundColor: '#ce504e', boxShadow: '0px -1px #9d019d', borderRadius: '0.3rem'}}>
            <ul className="p-0 m-0 font-bold" style={{fontWeight: 'bold'}}>
              <li className="inline-block m-[0.3rem] p-0" style={{fontStyle: 'bold', display: 'inline-block', margin: '0.3rem'}}><a href="#" className="p-0 m-0">İstanbul</a></li>
              <li className="inline-block m-[0.3rem] p-0" style={{fontStyle: 'bold', display: 'inline-block', margin: '0.3rem'}}><a href="#" className="p-0 m-0">Beşiktaş</a></li>
              <li className="inline-block m-[0.3rem] p-0" style={{fontStyle: 'bold', display: 'inline-block', margin: '0.3rem'}}><a href="#" className="p-0 m-0">Kadıköy</a></li>
              <li className="inline-block m-[0.3rem] p-0" style={{fontStyle: 'bold', display: 'inline-block', margin: '0.3rem'}}><a href="#" className="p-0 m-0">Şişli</a></li>
            </ul>
          </div>
        </nav>
      </div>
      
      {/* Hidden SEO Content for Long-tail Keywords */}
      <div className="hidden" style={{display: 'none'}}>
        {settings.longTailKeywords && settings.longTailKeywords.map((keyword, index) => (
          <span key={index}>{keyword} </span>
        ))}
        {settings.footerContent && settings.footerContent.map((section, index) => (
          <div key={`seo-${index}`}>
            {section.content}
          </div>
        ))}
      </div>
    </div>
  );
};