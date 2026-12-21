import { useTranslation } from 'react-i18next';

import { Boons, boonToString } from '../../constants/hades/boons'

export function HadesCompanion() {
  const { t: tCommon } = useTranslation('common');
  const { t: tHades } = useTranslation('hades');

  return (
    <>
      <h1>{tCommon('app.name')}</h1>
      <p>{tHades('underConstruction')}</p>
      <p>{boonToString(Boons.Athena.DIVINE_FLOURISH)}</p>
      <p>{boonToString(Boons.Ares.SOME_OTHER_ARES_BOON)}</p>
    </>
  )
}