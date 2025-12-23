import { useEffect } from 'react';

export const useSEO = (title, description, image = '/learn33.png') => {
  useEffect(() => {
    document.title = `${title} | Learn3 - Web3 Education Platform`;

    // Update meta tags
    const updateMeta = (name, content) => {
      let meta = document.querySelector(`meta[name="${name}"]`);
      if (!meta) {
        meta = document.createElement('meta');
        meta.name = name;
        document.head.appendChild(meta);
      }
      meta.content = content;
    };

    updateMeta('description', description);
    updateMeta('og:title', `${title} | Learn3`);
    updateMeta('og:description', description);
    updateMeta('og:image', image);
    updateMeta('twitter:card', 'summary_large_image');
    updateMeta('twitter:title', `${title} | Learn3`);
    updateMeta('twitter:description', description);
    updateMeta('twitter:image', image);

  }, [title, description, image]);
};

// Usage in components:
// useSEO('NFT Hub', 'Deep-dives on standards, marketplaces, creator tools, royalties, and utilities');