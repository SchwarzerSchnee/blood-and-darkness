export const CoreSlots = {
    ATTACK: 11,
    SPECIAL: 12,
    CAST: 13,
    DASH: 14,
    CALL: 15,
} as const

export type CoreSlotId = typeof CoreSlots[keyof typeof CoreSlots]

const coreSlotStrings = new Map<number, string>()

for (const [name, id] of Object.entries(CoreSlots)) {
    coreSlotStrings.set(id as number, `$CoreSlots.${name}`)
}

export function godToString(id: CoreSlotId): string {
    return coreSlotStrings.get(id) ?? `Unknown core slot (${id})`
}