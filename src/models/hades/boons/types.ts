import type { BoonId } from '../../../constants/hades/boons'

export const CoreSlots = {
    ATTACK: 1,
    SPECIAL: 2,
    CAST: 3,
    DASH: 4,
    CALL: 5,
} as const

type CoreSlotId = typeof CoreSlots[keyof typeof CoreSlots]

export const EffectUnitKeys = {
    Percent: 'boons.units.percent',
} as const

type EffectUnitKey = typeof EffectUnitKeys[keyof typeof EffectUnitKeys]

type Effect = {
    readonly labelKey: string
    readonly value: number | readonly [number, number] | string //string would also be a translation key
    readonly sign?: 1 | -1
    readonly unitKey?: EffectUnitKey
    readonly annotationKey?: string
}

//TODO:
//- implement a function for effect formatting (strings alone can't solve this independently of language)
/*export*/ type BoonDefinition = {
    readonly id: BoonId
    readonly coreSlot?: CoreSlotId
    readonly nameKey: string
    readonly descriptionKey: string
    readonly effects?: readonly Effect[]
    readonly isPomable: boolean
    //readonly requires: Requirement | null //TODO
}

//used for matching both against the above BoonDefinition as well as against identity and completion of the IDs
export type BoonDefinitions<T extends Record<string, BoonId>> = {
    readonly [K in keyof T]: BoonDefinition & {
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

export type BoonDefinitions<T extends Record<string, BoonId>> = {
    [K in keyof T]: BoonDefinition & Definitions<T>[K]
}
*/