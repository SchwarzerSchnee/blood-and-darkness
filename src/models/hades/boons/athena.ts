import { Boons } from '../../../constants/hades/boons'

import { type BoonDefinitions, CoreSlots, EffectUnits } from './types'

export const AthenaBoons = {
    DIVINE_STRIKE: {
        id: Boons.Athena.DIVINE_STRIKE,
        coreSlot: CoreSlots.ATTACK,
        name: 'boons.athena.divineStrike.name',
        description: 'boons.athena.divineStrike.description',
        effectLabel: 'boons.athena.divineStrike.effectLabel',
        effectValue: 40,
        effectUnit: EffectUnits.Percent,
        isPomable: true,
    },
} as const satisfies Partial<BoonDefinitions<typeof Boons.Athena>>
//as const satisfies BoonDefinitions<typeof Boons.Athena> //TODO replace with this (checks for the boons being all defined)