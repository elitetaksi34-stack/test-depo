import React from 'react';
import { Profile } from '../types';

interface ProfileCardProps {
  profile: Profile;
  variant: 'large' | 'small';
  showBadges?: boolean;
  showDescriptions?: boolean;
}

export const ProfileCard: React.FC<ProfileCardProps> = ({ profile, variant, showBadges = true, showDescriptions = true }) => {
  // Variant 'large' is for the VIP grid (now 2 columns)
  // Variant 'small' is for the Standard grid (4 columns)

  const isVip = variant === 'large';

  return (
    <a 
      href={profile.targetUrl} 
      target="_blank" 
      rel="nofollow noopener noreferrer"
      title={profile.name}
      className="block text-center"
    >
      <div className="girl_name block p-1 font-bold" style={{textShadow: '1px 1px 1px #743600', backgroundColor: '#2e3b4e', color: '#FFFCE0', padding: '0.2rem'}}>
        {profile.name}
      </div>
      <div className="region block p-1" style={{textShadow: '0px 0px 2px #744600', color: '#FFFCE0', backgroundColor: 'transparent', padding: '0.2rem'}}>
        {profile.description}
      </div>
    </a>
  );
};