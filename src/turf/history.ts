export interface HistoryMatch {
  matchId: number
  endedAt: number
  standings: Array<{ id?: string; nickname: string; territory: number; knockouts: number }>
}

export type HistoryMetric = 'wins' | 'kills' | 'occupancy'

export function rankHistory(matches: HistoryMatch[], metric: HistoryMetric) {
  const totals = new Map<string, { nickname: string; played: number; wins: number; kills: number; turf: number }>()
  for (const match of matches) {
    match.standings.forEach((player, position) => {
      // Older room servers only include display names.
      const key = player.id ?? 'name:' + player.nickname
      const row = totals.get(key) ?? { nickname: player.nickname, played: 0, wins: 0, kills: 0, turf: 0 }
      row.nickname = player.nickname
      row.played++
      if (position === 0) row.wins++
      row.kills += player.knockouts
      row.turf += player.territory
      totals.set(key, row)
    })
  }
  const rows = Array.from(totals.values(), row => ({
    ...row, occupancy: Number((row.turf / row.played).toFixed(1)),
  })).sort((a, b) => b[metric] - a[metric] || a.nickname.localeCompare(b.nickname))
  let rank = 0
  return rows.map((row, index) => {
    if (!index || rows[index - 1][metric] !== row[metric]) rank = index + 1
    return { ...row, rank }
  })
}
