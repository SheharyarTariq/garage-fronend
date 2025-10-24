import React from 'react';
import { useTranslations } from 'next-intl';

const TermsAndConditions = () => {
    const t = useTranslations('Legal.terms');
    return (
        <div className="lg:px-24 px-6 py-8">
          <h1 className="text-2xl font-semibold mb-4 text-JetGray">{t('title')}</h1>
          <p className="mb-2 text-DeepSpaceBlue" dangerouslySetInnerHTML={{ __html: t('address') }} />

          <div className="my-4 border-t border-gray-300"></div>

          <p className="mb-2 text-DeepSpaceBlue">{t('welcome')}</p>
          <p className="mb-4 text-DeepSpaceBlue">{t('agree')}</p>

          <h2 className="text-xl font-semibold mb-2 text-JetGray"><b>{t('serviceTitle')}</b></h2>
          <p className="mb-4 text-DeepSpaceBlue">{t('service')}</p>

          <h2 className="text-xl font-semibold mb-2 text-JetGray"><b>{t('listingsTitle')}</b></h2>
          <p className="mb-4 text-DeepSpaceBlue" dangerouslySetInnerHTML={{ __html: t('listings') }} />

          <h2 className="text-xl font-semibold mb-2 text-JetGray"><b>{t('brandsTitle')}</b></h2>
          <p className="mb-4 text-DeepSpaceBlue" dangerouslySetInnerHTML={{ __html: t('brands') }} />

          <h2 className="text-xl font-semibold mb-2 text-JetGray"><b>{t('privacyTitle')}</b></h2>
          <p className="mb-4 text-DeepSpaceBlue">{t('privacy1')}</p>
          <p className="mb-4 text-DeepSpaceBlue" dangerouslySetInnerHTML={{ __html: t('privacy2') }} />

          <h2 className="text-xl font-semibold mb-2 text-JetGray"><b>{t('liabilityTitle')}</b></h2>
          <p className="mb-4 text-DeepSpaceBlue">{t('liability')}</p>

          <h2 className="text-xl font-semibold mb-2 text-JetGray"><b>{t('legalTitle')}</b></h2>
          <p className="mb-4 text-DeepSpaceBlue" dangerouslySetInnerHTML={{ __html: t('legal') }} />

          <h2 className="text-xl font-semibold mb-2 text-JetGray"><b>{t('disclaimerTitle')}</b></h2>
          <p className="mb-2 text-DeepSpaceBlue" dangerouslySetInnerHTML={{ __html: t('disclaimer') }} />
        </div>
    );
};

export default TermsAndConditions;
