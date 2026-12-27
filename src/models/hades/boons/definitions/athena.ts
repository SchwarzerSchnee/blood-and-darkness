import { Boons } from '../../../../constants/hades/boons'

import { type BoonDefinitions, CoreSlots, EffectUnitKeys } from '../types'

export const AthenaBoonDefinitions = {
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
    DIVINE_FLOURISH: {
        id: Boons.Athena.DIVINE_FLOURISH,
        coreSlot: CoreSlots.SPECIAL,
        nameKey: 'boons.athena.divineFlourish.name',
        descriptionKey: 'boons.athena.divineFlourish.description',
        effects: [{
            labelKey: 'boons.athena.divineFlourish.effectLabel',
            value: 60,
            sign: 1,
            unitKey: EffectUnitKeys.Percent,
        }],
        isPomable: true,
    },
    PHALANX_SHOT: {
        id: Boons.Athena.PHALANX_SHOT,
        coreSlot: CoreSlots.CAST,
        nameKey: 'boons.athena.phalanxShot.name',
        descriptionKey: 'boons.athena.phalanxShot.description',
        effects: [{
            labelKey: 'boons.athena.phalanxShot.effectLabel',
            value: [50, 85],
        }],
        isPomable: true,
    }
} as const satisfies Partial<BoonDefinitions<typeof Boons.Athena, 'Athena'>>
//as const satisfies BoonDefinitions<typeof Boons.Athena, 'Athena'> //TODO replace with this (checks for the boons being all defined)