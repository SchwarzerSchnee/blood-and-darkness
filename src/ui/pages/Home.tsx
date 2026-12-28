import { useTranslation } from 'react-i18next';

export function Home() {
  const { t: tCommon } = useTranslation('common');

  return (
    <>
      <h1>{tCommon('app.name')}</h1>
      <p>{tCommon('app.description')}</p>
    </>
  )
}