import { useTranslation } from 'react-i18next';

import { Boons, boonToString } from '../../constants/hades/boons'
import { AthenaBoons } from '../../models/hades/boons/athena';

export function HadesCompanion() {
  const { t: tCommon } = useTranslation('common');
  const { t: tHades } = useTranslation('hades');

  return (
    <>
      <h1>{tCommon('app.name')}</h1>
      <p>{tHades('underConstruction')}</p>
      <p>{boonToString(Boons.Athena.DIVINE_FLOURISH)}</p>
      <p>{boonToString(Boons.Ares.SOME_OTHER_ARES_BOON)}</p>
      <p>{JSON.stringify(AthenaBoons.DIVINE_STRIKE)}</p>
      <p>{tHades(AthenaBoons.DIVINE_STRIKE.name)}</p>
      <p>{tHades(AthenaBoons.DIVINE_STRIKE.description)}</p>
      <p>{tHades(AthenaBoons.DIVINE_STRIKE.effectLabel) + AthenaBoons.DIVINE_STRIKE.effectValue + tHades(AthenaBoons.DIVINE_STRIKE.effectUnit)}</p>
    </>
  )
}