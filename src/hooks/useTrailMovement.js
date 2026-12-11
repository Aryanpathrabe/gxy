import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import {
  REACH, TRAIL_MAX, TRAIL_MIN, TRAIL_START, TRAIL_STOPS, WORLD_HEIGHT, WORLD_WIDTH,
  nearestStop,
} from '../data/trail.js'

const WALK_SPEED = 465
const STEP_LENGTH = 55
const STEP_SECONDS = 0.18
const POSE_DISTANCE = STEP_LENGTH / 3
const SPRITE_FRAMES = 6
const directionKeys = { arrowleft: -1, a: -1, arrowright: 1, d: 1 }

function limitToTrail(x) {
  return Math.max(TRAIL_MIN, Math.min(TRAIL_MAX, x))
}

export default function useTrailMovement({ stageRef, worldRef, shellRef, paused }) {
  const model = useRef({
    x: TRAIL_START,
    direction: 1,
    walkedDistance: 0,
    width: 0,
    height: 0,
    held: new Map(),
    target: null,
    frame: 0,
    previousTime: 0,
    statusKey: '',
    reducedMotion: false,
  })
  const [status, setStatus] = useState({
    currentId: 'trailhead',
    nearbyId: 'trailhead',
    visibleIds: ['trailhead'],
  })
  const position = model.current

  const draw = useCallback((moving = false) => {
    const world = worldRef.current
    const shell = shellRef.current
    if (!world || !shell || !position.width || !position.height) return

    const scale = Math.max(position.height / WORLD_HEIGHT, position.width / WORLD_WIDTH)
    const viewWidth = position.width / scale
    const followOffset = viewWidth * 0.48
    const cameraAt = (x) => Math.max(0, Math.min(WORLD_WIDTH - viewWidth, x - followOffset))
    const camera = cameraAt(position.x)
    const nearest = nearestStop(position.x)
    const nearbyId = Math.abs(nearest.x - position.x) <= REACH ? nearest.id : null
    const visibleIds = TRAIL_STOPS
      .filter(({ signX }) => signX >= camera && signX <= camera + viewWidth)
      .map(({ id }) => id)
    const key = [nearest.id, nearbyId, ...visibleIds].join('|')

    world.style.setProperty('--camera-offset', `${-camera * scale}px`)
    world.style.setProperty('--world-scale', scale)
    world.style.setProperty('--walker-x', `${position.x}px`)
    world.style.setProperty('--walker-direction', position.direction)
    const showStride = moving && !position.reducedMotion
    const pose = showStride ? (1 + Math.floor(position.walkedDistance / POSE_DISTANCE)) % SPRITE_FRAMES : 0
    world.style.setProperty('--walker-pose', `${pose * 100 / (SPRITE_FRAMES - 1)}%`)
    world.dataset.moving = String(showStride)
    shell.style.setProperty('--intro-offset', `${(cameraAt(TRAIL_START) - camera) * scale}px`)

    if (key !== position.statusKey) {
      position.statusKey = key
      setStatus({ currentId: nearest.id, nearbyId, visibleIds })
    }
  }, [position, shellRef, worldRef])

  const tick = useCallback(function advance(time) {
    position.frame = 0
    const seconds = Math.max(0, Math.min((time - position.previousTime) / 1000, 0.25))
    position.previousTime = time

    const heldDirection = Array.from(position.held.values()).at(-1)
    const target = position.target
    const direction = target ? Math.sign(target.x - position.x) : heldDirection
    const oldX = position.x
    const speed = target?.stepDirection ? STEP_LENGTH / STEP_SECONDS : WALK_SPEED
    const distance = speed * seconds

    if (direction) {
      position.direction = direction
      const step = target ? Math.min(distance, Math.abs(target.x - oldX)) : distance
      position.x = limitToTrail(oldX + direction * step)
    }

    const arrived = target && Math.abs(position.x - target.x) < 1
    if (arrived) {
      position.x = target.x
      position.target = null
    }

    const traveled = Math.abs(position.x - oldX)
    position.walkedDistance += traveled
    draw(traveled > 0 && (!arrived || Boolean(heldDirection)))

    if (arrived) target.onArrival?.()
    if (position.held.size || position.target) {
      position.frame = requestAnimationFrame(advance)
    } else {
      position.previousTime = 0
    }
  }, [draw, position])

  const queueFrame = useCallback(() => {
    if (!position.frame) {
      position.previousTime = performance.now()
      position.frame = requestAnimationFrame(tick)
    }
  }, [position, tick])

  const stop = useCallback(() => {
    cancelAnimationFrame(position.frame)
    position.frame = 0
    position.previousTime = 0
    position.target = null
    position.held.clear()
    draw()
  }, [draw, position])

  const step = useCallback((direction) => {
    if (paused) return
    position.direction = direction
    const from = position.target?.stepDirection === direction ? position.target.x : position.x
    const destination = limitToTrail(from + direction * STEP_LENGTH)
    if (position.reducedMotion || destination === position.x) {
      position.target = null
      position.x = destination
      draw()
      return
    }
    position.target = { x: destination, stepDirection: direction }
    queueFrame()
  }, [draw, paused, position, queueFrame])

  const press = useCallback((direction, source) => {
    if (paused || position.held.has(source)) return
    step(direction)
    position.held.set(source, direction)
    queueFrame()
  }, [paused, position, queueFrame, step])

  const release = useCallback((source, cancelled = false) => {
    if (!position.held.delete(source)) return
    const remainingDirection = Array.from(position.held.values()).at(-1)
    if (cancelled || (remainingDirection && remainingDirection !== position.target?.stepDirection)) {
      position.target = null
    }
    if (!position.held.size && !position.target) stop()
  }, [position, stop])

  const walkTo = useCallback((x, onArrival) => {
    if (paused) return
    stop()
    const destination = limitToTrail(x)
    position.direction = Math.sign(destination - position.x) || position.direction

    if (position.reducedMotion || position.x === destination) {
      position.x = destination
      draw()
      onArrival?.()
      return
    }

    position.target = { x: destination, onArrival }
    queueFrame()
  }, [draw, paused, position, queueFrame, stop])

  const reset = useCallback(() => {
    stop()
    position.x = TRAIL_START
    position.direction = 1
    position.walkedDistance = 0
    draw()
  }, [draw, position, stop])

  useLayoutEffect(() => {
    const stage = stageRef.current
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')

    function measure() {
      position.width = stage.clientWidth
      position.height = stage.clientHeight
      position.reducedMotion = preference.matches
      draw()
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(stage)
    preference.addEventListener('change', measure)

    return () => {
      observer.disconnect()
      preference.removeEventListener('change', measure)
      cancelAnimationFrame(position.frame)
      position.frame = 0
    }
  }, [draw, position, stageRef])

  useEffect(() => {
    if (paused) {
      stop()
      return
    }

    function keyDown(event) {
      const key = event.key.toLowerCase()
      if (!Object.hasOwn(directionKeys, key) || event.defaultPrevented
        || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey
        || event.target.closest?.('input, textarea, select, [contenteditable]')) return

      event.preventDefault()
      press(directionKeys[key], `key:${key}`)
    }

    function keyUp(event) {
      const key = event.key.toLowerCase()
      if (Object.hasOwn(directionKeys, key)) release(`key:${key}`)
    }

    function onVisibilityChange() {
      if (document.hidden) stop()
    }

    window.addEventListener('keydown', keyDown)
    window.addEventListener('keyup', keyUp)
    window.addEventListener('blur', stop)
    document.addEventListener('visibilitychange', onVisibilityChange)

    return () => {
      window.removeEventListener('keydown', keyDown)
      window.removeEventListener('keyup', keyUp)
      window.removeEventListener('blur', stop)
      document.removeEventListener('visibilitychange', onVisibilityChange)
    }
  }, [paused, press, release, stop])

  return { ...status, press, release, reset, step, stop, walkTo }
}
