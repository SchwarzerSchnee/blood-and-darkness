export const Gods = {
    ZEUS: 1,
    POSEIDON: 2,
    ATHENA: 3,
    APHRODITE: 4,
    ARTEMIS: 5,
    ARES: 6,
    DIONYSUS: 7,
    HERMES: 8,
    DEMETER: 9,
} as const

export type GodId = typeof Gods[keyof typeof Gods]

const godStrings = new Map<number, string>()

for (const [name, id] of Object.entries(Gods)) {
    godStrings.set(id as number, `$Gods.${name}`)
}

export function godToString(id: GodId): string {
    return godStrings.get(id) ?? `Unknown god (${id})`
}