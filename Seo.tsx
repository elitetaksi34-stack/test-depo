import React from 'react';
import { Helmet } from 'react-helmet-async';
import { SiteSettings } from '../types';

interface SeoProps {
  settings: SiteSettings;
}

export const Seo: React.FC<SeoProps> = ({ settings }) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": settings.siteTitle,
    "description": settings.seoDescription,
    "url": window.location.href,
    "image": "https://picsum.photos/1200/630"
  };

  return (
    <Helmet>
      <title>{settings.seoTitle}</title>
      <meta name="description" content={settings.seoDescription} />
      
      {/* Open Graph */}
      <meta property="og:title" content={settings.seoTitle} />
      <meta property="og:description" content={settings.seoDescription} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content="https://picsum.photos/1200/630" />
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={settings.seoTitle} />
      <meta name="twitter:description" content={settings.seoDescription} />

      {/* Schema.org */}
      <script type="application/ld+json">
        {JSON.stringify(schema)}
      </script>
    </Helmet>
  );
};
