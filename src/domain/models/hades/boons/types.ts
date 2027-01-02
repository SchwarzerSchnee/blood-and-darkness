import type { ParseKeys } from 'i18next'

import { Gods, type GodId } from '../../../constants/hades/gods'
import type { BoonId } from '../../../constants/hades/boons'
import type { CoreSlotId } from '../../../constants/hades/coreSlots'

type GodName<G extends GodId> = {
    [K in keyof typeof Gods]: typeof Gods[K] extends G ? K : never
}[keyof typeof Gods]

/*type GodTranslationKey<G extends God> = Extract<
    ParseKeys<'hades'>,
    `boons.${Lowercase<G & string>}.${string}`
>*/
type GodTranslationKey<G extends GodId> = Extract<
    ParseKeys<'hades'>,
    `boons.${Lowercase<GodName<G> & string>}.${string}`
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

type Effect<G extends GodId> = {
    readonly labelKey: GodTranslationKey<G>
    readonly value: number | readonly [number, number] | GodTranslationKey<G>
    readonly sign?: 1 | -1
    readonly unitKey?: EffectUnitKey
    readonly annotationKey?: GodTranslationKey<G>
}

type BoonDefinition<G extends GodId> = {
    readonly id: BoonId
    readonly coreSlot?: CoreSlotId
    readonly nameKey: GodTranslationKey<G>
    readonly descriptionKey: GodTranslationKey<G>
    readonly effects?: readonly Effect<G>[]
    readonly isPomable: boolean
    readonly isSellable: boolean
    //readonly requires: Requirement | null //TODO
}

export type AnyBoonDefinition = {
    [G in GodId]: BoonDefinition<G>
}[GodId]

//used for matching both against the above BoonDefinition as well as against identity and completion of the IDs
export type BoonDefinitions<
    T extends Record<string, BoonId>,
    G extends GodId,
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