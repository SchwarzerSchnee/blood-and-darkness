import { useTranslation } from 'react-i18next';

export function HadesCompanion() {
  const { t: tCommon } = useTranslation('common');
  const { t: tHades } = useTranslation('hades');

  return (
    <>
      <h1>{tCommon('app.name')}</h1>
      <p>{tHades('underConstruction')}</p>
    </>
  )
}