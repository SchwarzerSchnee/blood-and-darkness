import { Boons } from '../../../constants/hades/boons'

import { type BoonDefinitions, CoreSlots, EffectUnitKeys } from './types'

export const AthenaBoons = {
    DIVINE_STRIKE: {
        id: Boons.Athena.DIVINE_STRIKE,
        coreSlot: CoreSlots.ATTACK,
        nameKey: 'boons.athena.divineStrike.name',
        descriptionKey: 'boons.athena.divineStrike.description',
        effects: [{
            labelKey: 'boons.athena.divineStrike.effectLabel',
            value: 40,
            sign: 1,
            unitKey: EffectUnitKeys.Percent,
        }],
        isPomable: true,
    },
} as const satisfies Partial<BoonDefinitions<typeof Boons.Athena, 'Athena'>>
//as const satisfies BoonDefinitions<typeof Boons.Athena, 'Athena'> //TODO replace with this (checks for the boons being all defined)