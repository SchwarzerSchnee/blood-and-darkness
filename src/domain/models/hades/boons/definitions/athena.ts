import { Gods } from '../../../../constants/hades/gods'
import { Boons } from '../../../../constants/hades/boons'
import { CoreSlots } from '../../../../constants/hades/coreSlots'

import { type BoonDefinitions, EffectUnitKeys } from '../types'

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
        isSellable: true,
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
        isSellable: true,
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
        isSellable: true,
    },
    PHALANX_FLARE: {
        id: Boons.Athena.PHALANX_FLARE,
        coreSlot: CoreSlots.CAST,
        nameKey: 'boons.athena.phalanxFlare.name',
        descriptionKey: 'boons.athena.phalanxFlare.description',
        effects: [{
            labelKey: 'boons.athena.phalanxFlare.effectLabel',
            value: [50, 80],
        }],
        isPomable: true,
        isSellable: true,
    },
    DIVINE_DASH: {
        id: Boons.Athena.DIVINE_DASH,
        coreSlot: CoreSlots.DASH,
        nameKey: 'boons.athena.divineDash.name',
        descriptionKey: 'boons.athena.divineDash.description',
        effects: [{
            labelKey: 'boons.athena.divineDash.effectLabel',
            value: 10
        }],
        isPomable: true,
        isSellable: true,
    },
    ATHENAS_AID: {
        id: Boons.Athena.ATHENAS_AID,
        coreSlot: CoreSlots.CALL,
        nameKey: 'boons.athena.athenasAid.name',
        descriptionKey: 'boons.athena.athenasAid.description',
        effects: [{
            labelKey: 'boons.athena.athenasAid.effectLabel',
            value: 1.5,
            unitKey: EffectUnitKeys.Seconds,
        }, {
            labelKey: 'boons.athena.athenasAid.maxGaugeBonus',
            value: 6,
            unitKey: EffectUnitKeys.XDuration,
        }],
        isPomable: true,
        isSellable: true,
    },
    HOLY_SHIELD: {
        id: Boons.Athena.HOLY_SHIELD,
        nameKey: 'boons.athena.holyShield.name',
        descriptionKey: 'boons.athena.holyShield.description',
        effects: [{
            labelKey: 'boons.athena.holyShield.effectLabel',
            value: 30,
        }],
        isPomable: true,
        isSellable: true,
    },
    BRONZE_SKIN: {
        id: Boons.Athena.BRONZE_SKIN,
        nameKey: 'boons.athena.bronzeSkin.name',
        descriptionKey: 'boons.athena.bronzeSkin.description',
        effects: [{
            labelKey: 'boons.athena.bronzeSkin.effectLabel',
            value: 5,
            sign: 1,
            unitKey: EffectUnitKeys.Percent
        }],
        isPomable: true,
        isSellable: true,
    },
    DEATHLESS_STAND: {
        id: Boons.Athena.DEATHLESS_STAND,
        nameKey: 'boons.athena.deathlessStand.name',
        descriptionKey: 'boons.athena.deathlessStand.description',
        effects: [{
            labelKey: 'boons.athena.deathlessStand.effectLabel',
            value: 2,
            unitKey: EffectUnitKeys.Seconds,
        }],
        isPomable: false,
        isSellable: false,
    },
    LAST_STAND: {
        id: Boons.Athena.LAST_STAND,
        nameKey: 'boons.athena.lastStand.name',
        descriptionKey: 'boons.athena.lastStand.description',
        effects: [{
            labelKey: 'boons.athena.lastStand.effectLabel',
            value: 10,
            sign: 1,
            unitKey: EffectUnitKeys.Percent,
        }],
        isPomable: false,
        isSellable: false,
    },
    PROUD_BEARING: {
        id: Boons.Athena.PROUD_BEARING,
        nameKey: 'boons.athena.proudBearing.name',
        descriptionKey: 'boons.athena.proudBearing.description',
        effects: [{
            labelKey: 'boons.athena.proudBearing.effectLabel',
            value: 20,
            unitKey: EffectUnitKeys.Percent,
        }],
        isPomable: true,
        isSellable: true,
    },
    SURE_FOOTING: {
        id: Boons.Athena.SURE_FOOTING,
        nameKey: 'boons.athena.sureFooting.name',
        descriptionKey: 'boons.athena.sureFooting.description',
        effects: [{
            labelKey: 'boons.athena.sureFooting.effectLabel',
            value: 60,
            sign: 1,
            unitKey: EffectUnitKeys.Percent,
        }],
        isPomable: false,
        isSellable: true,
    },
    BLINDING_FLASH: {
        id: Boons.Athena.BLINDING_FLASH,
        nameKey: 'boons.athena.blindingFlash.name',
        descriptionKey: 'boons.athena.blindingFlash.description',
        effects: [{
            labelKey: 'boons.athena.blindingFlash.effectLabel',
            value: 50,
            sign: 1,
            unitKey: EffectUnitKeys.Percent,
        }],
        isPomable: true,
        isSellable: true,
    },
    BRILLIANT_RIPOSTE: {
        id: Boons.Athena.BRILLIANT_RIPOSTE,
        nameKey: 'boons.athena.brilliantRiposte.name',
        descriptionKey: 'boons.athena.brilliantRiposte.description',
        effects: [{
            labelKey: 'boons.athena.brilliantRiposte.effectLabel',
            value: 80,
            sign: 1,
            unitKey: EffectUnitKeys.Percent,
        }],
        isPomable: true,
        isSellable: true,
    },
    DIVINE_PROTECTION: {
        id: Boons.Athena.DIVINE_PROTECTION,
        nameKey: 'boons.athena.divineProtection.name',
        descriptionKey: 'boons.athena.divineProtection.description',
        effects: [{
            labelKey: 'boons.athena.divineProtection.effectLabel',
            value: 20,
            unitKey: EffectUnitKeys.Seconds,
        }],
        isPomable: false,
        isSellable: true,
    },
} as const satisfies BoonDefinitions<typeof Boons.Athena, typeof Gods.ATHENA>
//as const satisfies Partial<BoonDefinitions<typeof Boons.Athena, typeof Gods.ATHENA>>
//as const satisfies BoonDefinitions<typeof Boons.Athena, typeof Gods.ATHENA>