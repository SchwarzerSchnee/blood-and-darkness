import { useTranslation } from 'react-i18next';

export function Hades2Companion() {
  const { t } = useTranslation('common');

  return (
    <>
      <h1>{t('app.name')}</h1>
      <p>{t('app.description')}</p>
    </>
  )
}