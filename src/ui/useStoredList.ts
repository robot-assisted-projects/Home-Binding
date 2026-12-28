import { useEffect, useState } from 'react'

// The consumer supplies valid identifiers. Removed records in old browser data stay hidden.
export function useStoredList(key: string, allowed: string[], limit = allowed.length) {
  const [ids, setIds] = useState<string[]>(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(key) ?? '[]')
      if (Array.isArray(saved)) {
        const valid = saved.filter((id): id is string => typeof id === 'string' && allowed.includes(id))
        return [...new Set(valid)].slice(0, limit)
      }
    } catch {
      /* Storage can be unavailable in private browsing. */
    }
    return []
  })
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(ids))
    } catch {
      /* Keep in memory. */
    }
  }, [ids, key])
  return [ids, setIds] as const
}

export const toggle = (ids: string[], id: string) =>
  ids.includes(id) ? ids.filter((i) => i !== id) : [...ids, id]
