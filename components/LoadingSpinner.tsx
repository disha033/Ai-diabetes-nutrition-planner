import React from 'react';
import { useLocalization } from '../localization';

const LoadingSpinner: React.FC = () => {
  const { t } = useLocalization();
  return (
    <div className="flex flex-col items-center justify-center h-full p-8">
      <div className="w-12 h-12 border-4 border-t-4 border-gray-200 border-t-teal-600 rounded-full animate-spin"></div>
      <p className="mt-4 text-lg text-gray-600">{t('loading.generating')}</p>
      <p className="mt-1 text-sm text-gray-500">{t('loading.generatingImages')}</p>
    </div>
  );
};

export default LoadingSpinner;
