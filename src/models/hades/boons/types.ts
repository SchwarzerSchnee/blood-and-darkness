import type { ParseKeys } from 'i18next'

import { Boons, type BoonId } from '../../../constants/hades/boons'

export const CoreSlots = {
    ATTACK: 1,
    SPECIAL: 2,
    CAST: 3,
    DASH: 4,
    CALL: 5,
} as const

type CoreSlotId = typeof CoreSlots[keyof typeof CoreSlots]

type God = keyof typeof Boons

type GodTranslationKey<G extends God> = Extract<
    ParseKeys<'hades'>,
    `boons.${Lowercase<G & string>}.${string}`
>

type EffectUnitTranslationKey = Extract<
    ParseKeys<'hades'>,
    `boons.units.${string}`
>

export const EffectUnitKeys = {
    Percent: 'boons.units.percent',
    Seconds: 'boons.units.seconds',
    XDuration: 'boons.units.xDuration',
} as const satisfies Record<string, EffectUnitTranslationKey>

type EffectUnitKey = typeof EffectUnitKeys[keyof typeof EffectUnitKeys]

type Effect<G extends God> = {
    readonly labelKey: GodTranslationKey<G>
    readonly value: number | readonly [number, number] | GodTranslationKey<G>
    readonly sign?: 1 | -1
    readonly unitKey?: EffectUnitKey
    readonly annotationKey?: GodTranslationKey<G>
}

//TODO review this:
type BoonTranslationKey<
    G extends God,
    B extends string,
> = Extract<
    ParseKeys<'hades'>,
    `boons.${Lowercase<G & string>}.${B}.${string}`
>

//TODO:
//- implement a function for effect formatting (strings alone can't solve this independently of language)
/*export*/ type BoonDefinition<G extends God> = {
    readonly id: BoonId
    readonly coreSlot?: CoreSlotId
    readonly nameKey: GodTranslationKey<G>
    readonly descriptionKey: GodTranslationKey<G>
    readonly effects?: readonly Effect<G>[]
    readonly isPomable: boolean
    readonly isSellable: boolean
    //readonly requires: Requirement | null //TODO
}

//used for matching both against the above BoonDefinition as well as against identity and completion of the IDs
export type BoonDefinitions<
    T extends Record<string, BoonId>,
    G extends God,
> = {
    readonly [K in keyof T]: BoonDefinition<G> & {
        readonly id: T[K]
    }
}

/*
//This goes one step further and matches IDs for all models, not just boons.
//TODO Move this one level up in the file tree once we actually have non-boon benefits in the app, and use it here.
export type Definitions<T extends Record<string, number>> = {
    readonly [K in keyof T]: {
        readonly id: T[K]
    }
}

//TODO probably add G extends God here to keep same integrity checks
export type BoonDefinitions<T extends Record<string, BoonId>> = {
    [K in keyof T]: BoonDefinition & Definitions<T>[K]
}
*/