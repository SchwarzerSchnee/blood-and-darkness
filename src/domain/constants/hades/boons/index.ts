import { Zeus } from './zeus'
import { Poseidon } from './poseidon'
import { Athena } from './athena'
import { Aphrodite } from './aphrodite'
import { Artemis } from './artemis'
import { Ares } from './ares'
import { Dionysus } from './dionysus'
import { Hermes } from './hermes'
import { Demeter } from './demeter'

export const Boons = {
    Zeus,
    Poseidon,
    Athena,
    Aphrodite,
    Artemis,
    Ares,
    Dionysus,
    Hermes,
    Demeter,
} as const

export type BoonId = {
    [C in keyof typeof Boons]:
        typeof Boons[C][keyof typeof Boons[C]]
}[keyof typeof Boons]

const boonStrings = new Map<number, string>()

for (const [category, boons] of Object.entries(Boons)) {
    for (const [name, id] of Object.entries(boons)) {
        boonStrings.set(id as number, `${category}.${name}`)
    }
}

export function boonToString(id: BoonId): string {
    return boonStrings.get(id) ?? `Unknown boon (${id})`
}