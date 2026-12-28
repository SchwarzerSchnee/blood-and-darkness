import { describe, it, expect } from 'vitest'

import { ZeusBoonDefinitions } from './definitions/zeus'
import { PoseidonBoonDefinitions } from './definitions/poseidon'
import { AthenaBoonDefinitions } from './definitions/athena'
import { AphroditeBoonDefinitions } from './definitions/aphrodite'
import { ArtemisBoonDefinitions } from './definitions/artemis'
import { AresBoonDefinitions } from './definitions/ares'
import { DionysusBoonDefinitions } from './definitions/dionysus'
import { HermesBoonDefinitions } from './definitions/hermes'
import { DemeterBoonDefinitions } from './definitions/demeter'

const DefinitionsByGod = {
    Zeus: ZeusBoonDefinitions,
    Poseidon: PoseidonBoonDefinitions,
    Athena: AthenaBoonDefinitions,
    Aphrodite: AphroditeBoonDefinitions,
    Artemis: ArtemisBoonDefinitions,
    Ares: AresBoonDefinitions,
    Dionysus: DionysusBoonDefinitions,
    Hermes: HermesBoonDefinitions,
    Demeter: DemeterBoonDefinitions,
} as const

type DefinitionLike = {
    readonly nameKey: string
    readonly descriptionKey: string
    readonly effects?: readonly {
        readonly labelKey: string
        readonly value: number | readonly [number, number] | string
        readonly annotationKey?: string
    }[]
}

type TranslationKeyEntry = {
    readonly god: string
    readonly boon: string
    readonly field: string
    readonly key: string
}

function collectTranslationKeys<T extends Record<string, DefinitionLike>>(
    god: string,
    definitions: T,
): TranslationKeyEntry[] {
    return Object.entries(definitions).flatMap(([boon, definition]) => [
        {
            god,
            boon,
            field: 'nameKey',
            key: definition.nameKey,
        },
        {
            god,
            boon,
            field: 'descriptionKey',
            key: definition.descriptionKey,
        },
        ...(definition.effects ?? []).flatMap((effect, index) => [
            {
                god,
                boon,
                field: `effects[${index}].labelKey`,
                key: effect.labelKey,
            },
            ...(typeof effect.value === 'string'
                ? [{
                    god,
                    boon,
                    field: `effects[${index}].value`,
                    key: effect.value,
                }]
                : []),
            ...(effect.annotationKey
                ? [{
                    god,
                    boon,
                    field: `effects[${index}].annotationKey`,
                    key: effect.annotationKey,
                }]
                : []),
        ]),
    ])
}

function toCamelCase(value: string): string {
    return value
        .toLowerCase()
        .replace(/_([a-z])/g, (_, letter: string) => letter.toUpperCase())
}

describe('BoonDefinitions', () => {
    it('should not reuse translation keys', () => {
        const entries = Object.entries(DefinitionsByGod).flatMap(
            ([god, definitions]) => collectTranslationKeys(god, definitions)
        )
        const occurrences = new Map<string, TranslationKeyEntry[]>()

        for (const entry of entries) {
            const group = occurrences.get(entry.key) ?? []
            group.push(entry)
            occurrences.set(entry.key, group)
        }

        const duplicates = Object.fromEntries(
            [...occurrences].filter(([, entries]) => entries.length > 1)
        )

        expect(duplicates).toEqual({})
    })

    it('should use the correct translation keys', () => {
        for (const [god, definitions] of Object.entries(DefinitionsByGod)) {
            for (const [boonName, boon] of Object.entries(definitions)) {
                const base = `boons.${god.toLowerCase()}.${toCamelCase(boonName)}`

                expect(boon.nameKey).toBe(`${base}.name`)
                expect(boon.descriptionKey).toBe(`${base}.description`)

                const [effectLabel, maxGaugeBonus] = boon.effects ?? []
                if (effectLabel) {
                    expect(effectLabel.labelKey).toBe(`${base}.effectLabel`)
                }
                if (maxGaugeBonus) {
                    expect(maxGaugeBonus.labelKey).toBe(`${base}.maxGaugeBonus`)
                }
            }
        }
    })
})