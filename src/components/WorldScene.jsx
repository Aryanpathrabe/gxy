import { ArrowUpRight, DoorOpen } from 'lucide-react'
import { ROAD_HEIGHT, TRAIL_STOPS } from '../data/trail.js'
import '../world.css'

const art = import.meta.env.BASE_URL + 'art/'

export default function WorldScene({ worldRef, nearbyId, visibleIds, onVisit }) {
  return (
    <div className="trail-world" ref={worldRef} data-moving="false">
      <img className="trail-tile trail-tile--start" src={`${art}alpine-trail.jpg`} alt="" fetchPriority="high" draggable="false" />
      <img className="trail-tile trail-tile--cabins" src={`${art}alpine-village.jpg`} alt="" decoding="async" draggable="false" />
      {TRAIL_STOPS.map((stop) => {
        const isBoard = stop.kind === 'board'
        const Icon = isBoard ? ArrowUpRight : DoorOpen
        const visible = visibleIds.includes(stop.id)
        return (
          <button
            className={`world-marker ${isBoard ? 'world-marker--board' : 'world-marker--cabin'}`}
            type="button"
            key={stop.id}
            style={{ left: stop.signX, top: stop.signY }}
            data-nearby={nearbyId === stop.id}
            aria-label={`${stop.action} at ${stop.name}`}
            aria-hidden={visible ? undefined : true}
            tabIndex={visible ? 0 : -1}
            onClick={() => onVisit(stop)}
          >
            <span className="world-marker__plate">{stop.name}<Icon size={17} aria-hidden="true" /></span>
          </button>
        )
      })}
      <div className="trail-walker" style={{ top: ROAD_HEIGHT }} aria-hidden="true">
        <div className="trail-walker__shadow" />
        <div className="trail-walker__sprite" />
      </div>
    </div>
  )
}
