import { describe, expect, it } from 'vitest'

import { Gods } from './gods'
import { Boons } from './boons'
import { CoreSlots } from './coreSlots'

const idGroups = {
    Gods,
    Boons,
    CoreSlots,
} as const

type IdEntry = {
    name: string
    id: number
}

const ids: IdEntry[] = Object.entries(idGroups).flatMap(([group, values]) =>
    Object.entries(values).flatMap(([key, value]) => {
        if (typeof value === 'number') {
            return [{ name: `${group}.${key}`, id: value }]
        }

        return Object.entries(value).map(([name, id]) => ({
            name: `${group}.${key}.${name}`,
            id: id as number,
        }))
    }),
)

describe('Hades IDs', () => {
    it('should be globally unique', () => {
        const occurrences = new Map<number, string[]>()

        for (const { name, id } of ids) {
            const names = occurrences.get(id) ?? []
            names.push(name)
            occurrences.set(id, names)
        }

        const duplicates = [...occurrences.entries()]
            .filter(([, names]) => names.length > 1)
            .map(([id, names]) => `${id}: ${names.join(', ')}`)

        expect(duplicates).toEqual([])
    })
})