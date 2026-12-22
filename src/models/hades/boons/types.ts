import type { BoonId } from '../../../constants/hades/boons'

export const CoreSlots = {
    ATTACK: 1,
    SPECIAL: 2,
    CAST: 3,
    DASH: 4,
    CALL: 5,
} as const

/*export*/ type CoreSlotId = typeof CoreSlots[keyof typeof CoreSlots]

export const EffectUnits = {
    Percent: 'boons.units.percent',
} as const

/*export*/ type EffectUnit = typeof EffectUnits[keyof typeof EffectUnits]

//TODO:
//- Call max gauge bonus is not represented here yet for simplicity's sake
//- stuff like 50 => 85 (as seen on some Casts) is also not represented yet
//- implement a function for effect formatting (strings alone can't solve this independently of language)
/*export*/ type BoonDefinition = {
    readonly id: BoonId
    readonly coreSlot?: CoreSlotId
    readonly name: string
    readonly description: string
    readonly effectLabel?: string
    readonly effectValue?: number
    readonly effectUnit?: EffectUnit
    readonly isPomable: boolean
    //readonly requires: Requirement | null //TODO
}

//used for matching both against the above BoonDefinition as well as against identity and completion of the IDs
export type BoonDefinitions<T extends Record<string, BoonId>> = {
    [K in keyof T]: BoonDefinition & {
        readonly id: T[K]
    }
}

/*
//This goes one step further and matches IDs for all models, not just boons.
//TODO Move this one level up in the file tree once we actually have non-boon benefits in the app, and use it here.
export type Definitions<T extends Record<string, number>> = {
    [K in keyof T]: {
        readonly id: T[K]
    }
}

export type BoonDefinitions<T extends Record<string, BoonId>> = {
    [K in keyof T]: BoonDefinition & Definitions<T>[K]
}
*/