import React from 'react';
import { useLocalization } from '../localization';

const Footer: React.FC = () => {
  const { t } = useLocalization();
  return (
    <footer className="bg-white mt-8">
      <div className="container mx-auto px-4 md:px-8 py-4 text-center text-gray-500">
        <p className="font-semibold text-gray-600">{t('footer.tagline')}</p>
        <p className="text-sm">{t('footer.copyright', { year: new Date().getFullYear() })}</p>
      </div>
    </footer>
  );
};

export default Footer;