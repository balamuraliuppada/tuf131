import { expect, it } from 'vitest'
import { rankHistory } from '../src/turf/history'

it('ranks room players by wins, total kills and mean turf for matches played', () => {
  const a = { id: 'a', nickname: 'Jay', territory: 60, knockouts: 1 }
  const b = { id: 'b', nickname: 'Jay', territory: 30, knockouts: 6 }
  const c = { id: 'c', nickname: 'Lee', territory: 45, knockouts: 2 }
  const matches = [
    { matchId: 1, endedAt: 1, standings: [a, b] },
    { matchId: 2, endedAt: 2, standings: [c, { ...a, nickname: 'Nova', territory: 10 }] },
  ]
  expect(rankHistory(matches, 'wins').map(row => row.rank)).toEqual([1, 1, 3])
  expect(rankHistory(matches, 'kills')[0]).toMatchObject({ nickname: 'Jay', kills: 6 })
  expect(rankHistory(matches, 'occupancy').map(row => row.occupancy)).toEqual([45, 35, 30])
  expect(rankHistory(matches, 'occupancy')[1]).toMatchObject({ nickname: 'Nova', played: 2, kills: 2 })
})
