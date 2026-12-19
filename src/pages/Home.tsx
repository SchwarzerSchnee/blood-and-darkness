import { useTranslation } from 'react-i18next';

export function Home() {
  const { t } = useTranslation('common');

  return (
    <>
      <h1>{t('app.name')}</h1>
      <p>{t('app.description')}</p>
    </>
  )
}