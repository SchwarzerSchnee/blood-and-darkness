import { Athena } from './athena'
import { Ares } from './ares'

/* TODO:
Zeus 100+
Poseidon 200+
Aprodite 400+
Artemis 500+
Ares 600+
Dionysus 700+
Hermes 800+
Demeter 900+
*/
export const Boons = {
    Athena, // 300+
    Ares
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