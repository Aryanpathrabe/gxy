export const WORLD_HEIGHT = 724
export const WORLD_WIDTH = 4140
export const ROAD_HEIGHT = 612
export const TRAIL_START = 998
export const TRAIL_MIN = 105
export const TRAIL_MAX = WORLD_WIDTH - 115
export const REACH = 132

export const TRAIL_STOPS = [
  { id: 'trailhead', name: 'Trailhead', x: TRAIL_START, signX: 1084, signY: 565, kind: 'board', action: 'Read sign' },
  { id: 'lookout', name: 'Lookout', x: 1776, signX: 1897, signY: 570, kind: 'cabin', action: 'Enter lookout' },
  { id: 'workshop', name: 'Workshop', x: 2704, signX: 2827, signY: 570, kind: 'cabin', action: 'Enter workshop' },
  { id: 'post-office', name: 'Post office', x: 3490, signX: 3614, signY: 570, kind: 'cabin', action: 'Enter post office' },
]

export function nearestStop(x) {
  return TRAIL_STOPS.reduce((nearest, stop) =>
    Math.abs(stop.x - x) < Math.abs(nearest.x - x) ? stop : nearest)
}

export function routePercent(x) {
  const first = TRAIL_STOPS[0].x
  const last = TRAIL_STOPS.at(-1).x
  if (first === last) return 0
  const progress = (x - first) / (last - first)
  return Math.max(0, Math.min(100, progress * 100))
}
