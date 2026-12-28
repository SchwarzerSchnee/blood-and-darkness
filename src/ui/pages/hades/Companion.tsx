import { useTranslation, Trans } from 'react-i18next';

import { Boons, boonToString } from '../../../domain/constants/hades/boons'
import { AthenaBoonDefinitions } from '../../../domain/models/hades/boons/definitions/athena';

export function HadesCompanion() {
  const { t: tCommon } = useTranslation('common');
  const { t: tHades } = useTranslation('hades');

  return (
    <>
      <h1>{tCommon('app.name')}</h1>
      <p>{tHades('underConstruction')}</p>
      <p>{boonToString(Boons.Athena.DIVINE_FLOURISH)}</p>
      <p>{boonToString(Boons.Ares.SOME_OTHER_ARES_BOON)}</p>
      <p>{JSON.stringify(AthenaBoonDefinitions.DIVINE_STRIKE)}</p>
      <p>{tHades(AthenaBoonDefinitions.DIVINE_STRIKE.nameKey)}</p>
      <p><Trans ns='hades' i18nKey={AthenaBoonDefinitions.DIVINE_STRIKE.descriptionKey} /></p>
      <p>{tHades(AthenaBoonDefinitions.DIVINE_STRIKE.effects[0].labelKey) + AthenaBoonDefinitions.DIVINE_STRIKE.effects[0].value + tHades(AthenaBoonDefinitions.DIVINE_STRIKE.effects[0].unitKey)}</p>
    </>
  )
}

//<p><Trans i18nKey={AthenaBoons.DIVINE_STRIKE.description} /></p>
//<p><Trans ns='hades' i18nKey='boons.athena.divineStrike.description' /></p>