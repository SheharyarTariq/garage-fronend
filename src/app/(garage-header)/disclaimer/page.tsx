import React from 'react'
import { useTranslations } from 'next-intl'

const Page = () => {
    const t = useTranslations('Legal.disclaimer')
    return (
      <div className="lg:px-24 px-6 py-8">
        <h1 className="text-2xl font-semibold mb-4 text-JetGray">{t('title')}</h1>
        <p className="mb-2 text-DeepSpaceBlue">{t('p1')}</p>
        <p className="mb-2 text-DeepSpaceBlue">{t('p2')}</p>
        <p className="mb-4 text-DeepSpaceBlue">{t('acknowledge')}</p>
        <ul className="list-disc pl-5 mb-4">
          <li className="text-DeepSpaceBlue" dangerouslySetInnerHTML={{ __html: t('li1') }} />
          <li className="text-DeepSpaceBlue">{t('li2')}</li>
          <li className="text-DeepSpaceBlue">{t('li3')}</li>
          <li className="text-DeepSpaceBlue" dangerouslySetInnerHTML={{ __html: t('li4') }} />
        </ul>
        <p className="mb-2">{t('risk')}</p>
      </div>
    );
}

export default Page