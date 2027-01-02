import { useTranslation, Trans } from 'react-i18next'

import type { AnyBoonDefinition } from '../../../domain/models/hades/boons/types'

export function BoonDisplay({ boon }: { boon: AnyBoonDefinition }) {
  const { t: tHades } = useTranslation('hades')

  return (
    <div key={boon.id} className='flex flex-col gap-2 p-4 rounded-lg border border-gray-600 bg-gray-800'>
        <p>{tHades(boon.nameKey)}</p>
        <p><Trans ns='hades' i18nKey={boon.descriptionKey} /></p>
        <ul>
            {boon.effects?.map(effect => <li key={effect.labelKey}>{tHades(effect.labelKey)}{effect.unitKey ? tHades(effect.unitKey, {value: effect.value}) : effect.value}</li>)}
        </ul>
    </div>
  )
}