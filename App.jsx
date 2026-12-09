import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import {
  ArrowDownToLine, ArrowLeft, ArrowRight, Compass, DoorOpen,
  MapPin, RotateCcw, Signpost, X,
} from 'lucide-react'
import Contact from './components/Contact.jsx'
import Projects from './components/Projects.jsx'
import WorldScene from './components/WorldScene.jsx'
import { achievements, certifications, education, experience, profile, skills } from './data/portfolio.js'
import { TRAIL_STOPS, routePercent } from './data/trail.js'
import useTrailMovement from './hooks/useTrailMovement.js'
import './styles.css'

const cabinArt = import.meta.env.BASE_URL + 'art/cabin-interior.webp'

function MovementButton({ direction, movement }) {
  const Icon = direction < 0 ? ArrowLeft : ArrowRight

  return (
    <button
      className="walk-button"
      type="button"
      aria-label={direction < 0 ? 'Walk left' : 'Walk right'}
      onPointerDown={(event) => {
        if (event.button !== 0) return
        event.currentTarget.setPointerCapture(event.pointerId)
        movement.press(direction, `pointer:${event.pointerId}`)
      }}
      onPointerUp={(event) => movement.release(`pointer:${event.pointerId}`)}
      onPointerCancel={(event) => movement.release(`pointer:${event.pointerId}`, true)}
      onLostPointerCapture={(event) => movement.release(`pointer:${event.pointerId}`, true)}
      onClick={(event) => {
        if (event.detail === 0) movement.step(direction)
      }}
    >
      <Icon size={22} aria-hidden="true" />
    </button>
  )
}

function Route({ activeId, onWalkTo }) {
  return (
    <nav className="trail-route" aria-label="Forest stops">
      <div className="trail-route__line">
        <span className="trail-route__progress" aria-hidden="true" />
        {TRAIL_STOPS.map((stop) => (
          <button
            key={stop.id}
            type="button"
            className="trail-route__stop"
            style={{ left: `${routePercent(stop.x)}%` }}
            aria-label={`Walk to ${stop.name}`}
            aria-current={activeId === stop.id ? 'location' : undefined}
            onClick={() => onWalkTo(stop)}
          >
            <span aria-hidden="true" />
            <small>{stop.name}</small>
          </button>
        ))}
      </div>
    </nav>
  )
}

function ProfileNotes() {
  return (
    <>
      <p className="stop-dialog__lede">{profile.role}</p>
      {profile.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      {profile.resumeUrl && (
        <a className="primary-button" href={profile.resumeUrl} download>
          <ArrowDownToLine size={17} aria-hidden="true" /> Download résumé
        </a>
      )}
    </>
  )
}

function LookoutNotes() {
  return (
    <div className="lookout-notes">
      <details open>
        <summary>Skills</summary>
        <div className="lookout-notes__content">
          {skills.map((group) => (
            <div key={group.name}>
              <h3>{group.name}</h3>
              <p>{group.items.join(' · ')}</p>
            </div>
          ))}
        </div>
      </details>
      <details>
        <summary>Experience</summary>
        <div className="lookout-notes__content">
          {experience.map((entry) => (
            <article key={`${entry.role}-${entry.organization}`}>
              <h3>{entry.role}</h3>
              <p>{entry.organization} · {entry.period}</p>
              <p>{entry.description}</p>
            </article>
          ))}
        </div>
      </details>
      <details>
        <summary>Education and certifications</summary>
        <div className="lookout-notes__content">
          {[...education, ...certifications].map((entry) => (
            <article key={`${entry.title}-${entry.organization}`}>
              <h3>{entry.title}</h3>
              <p>{entry.organization} · {entry.period}</p>
            </article>
          ))}
        </div>
      </details>
      <details>
        <summary>Achievements</summary>
        <div className="lookout-notes__content">
          {achievements.map((entry) => (
            <article key={entry.title}>
              <h3>{entry.title}</h3>
              <p>{entry.description}</p>
            </article>
          ))}
        </div>
      </details>
    </div>
  )
}

const stopContent = {
  trailhead: { heading: `Meet ${profile.name}`, Content: ProfileNotes },
  lookout: { heading: 'The Lookout', Content: LookoutNotes },
  workshop: { heading: 'The Workshop', Content: Projects },
  'post-office': { heading: 'The Post Office', Content: () => <Contact profile={profile} /> },
}

function StopDialog({ stop, onClose }) {
  const dialogRef = useRef(null)
  const { heading, Content } = stopContent[stop.id]
  const isCabin = stop.kind === 'cabin'

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    if (!dialog.open) dialog.showModal()
  }, [])

  return (
    <dialog
      className={`stop-dialog ${isCabin ? 'stop-dialog--cabin' : 'stop-dialog--board'}`}
      ref={dialogRef}
      aria-labelledby="stop-heading"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close()
      }}
    >
      {isCabin && (
        <div className="stop-dialog__art">
          <img
            src={cabinArt}
            alt=""
            className={`stop-dialog__room stop-dialog__room--${stop.id}`}
          />
        </div>
      )}
      <div className="stop-dialog__panel">
        <header className="stop-dialog__header">
          <div>
            <p className="stop-dialog__label">{isCabin ? 'Inside the cabin' : 'Trailhead sign'}</p>
            <h2 id="stop-heading">{heading}</h2>
          </div>
          <button
            type="button"
            className="stop-dialog__close"
            aria-label="Back to trail"
            onClick={() => dialogRef.current.close()}
          >
            <X size={22} aria-hidden="true" />
          </button>
        </header>
        <div className="stop-dialog__body"><Content /></div>
      </div>
    </dialog>
  )
}

export default function App() {
  const shellRef = useRef(null)
  const stageRef = useRef(null)
  const worldRef = useRef(null)
  const [started, setStarted] = useState(false)
  const [openStop, setOpenStop] = useState(null)
  const begin = useCallback(() => setStarted(true), [])

  const movement = useTrailMovement({
    stageRef,
    worldRef,
    shellRef,
    paused: Boolean(openStop),
    onWalk: begin,
  })
  const currentStop = TRAIL_STOPS.find(({ id }) => id === movement.currentId)
  const nearbyStop = TRAIL_STOPS.find(({ id }) => id === movement.nearbyId)
  const { stop, walkTo, reset } = movement

  const open = useCallback((landmark) => {
    begin()
    stop()
    setOpenStop(landmark)
  }, [begin, stop])

  useEffect(() => {
    function onKeyDown(event) {
      if (event.defaultPrevented || event.metaKey || event.altKey || event.ctrlKey
        || event.repeat || !nearbyStop || openStop || event.key.toLowerCase() !== 'e') return
      event.preventDefault()
      open(nearbyStop)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [nearbyStop, open, openStop])

  function visit(landmark) {
    if (landmark === nearbyStop) open(landmark)
    else walkTo(landmark.x, () => open(landmark))
  }

  function restart() {
    reset()
    setStarted(false)
    stageRef.current.focus({ preventScroll: true })
  }

  function startExploring() {
    stageRef.current.focus({ preventScroll: true })
    walkTo(TRAIL_STOPS[0].x)
  }

  return (
    <main className="trail" ref={shellRef} aria-label="Trailhead forest portfolio">
      <p className="sr-only" id="trail-instructions">
        Use the left and right arrow keys, A and D, or the walk buttons to move.
        Press E or choose the nearby sign or door to explore it.
      </p>
      <section className="trail-stage" ref={stageRef} tabIndex={-1} aria-label="Forest scene" aria-describedby="trail-instructions">
        <WorldScene
          worldRef={worldRef}
          nearbyId={started ? movement.nearbyId : null}
          visibleIds={movement.visibleIds}
          onVisit={visit}
        />

        {started ? (
          <>
            <h1 className="sr-only">{profile.headline}</h1>
            <button className="trail-reset" type="button" onClick={restart}>
              <RotateCcw size={16} aria-hidden="true" /> <span>Back to start</span>
            </button>
          </>
        ) : (
          <div className="trail-intro">
            <div className="trail-intro__copy">
              <p className="trail-intro__tag"><Compass size={16} aria-hidden="true" /> Interactive portfolio</p>
              <h1>{profile.headline}</h1>
              <p className="trail-intro__description">{profile.intro}</p>
              <button type="button" className="primary-button" onClick={startExploring}>
                Start exploring <ArrowRight size={18} aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </section>

      <footer className="trail-controls" aria-label="Trail controls">
        <div className="trail-location">
          <span className="trail-location__icon"><MapPin size={20} aria-hidden="true" /></span>
          <div>
            <strong>{currentStop.name}</strong>
            <p>Hold <kbd>←</kbd> or <kbd>→</kbd> to walk</p>
          </div>
        </div>

        <Route activeId={movement.currentId} onWalkTo={(landmark) => walkTo(landmark.x)} />

        <div className="trail-actions">
          <button
            className="trail-interact"
            type="button"
            disabled={!nearbyStop}
            onClick={() => open(nearbyStop)}
            aria-label={nearbyStop?.action ?? 'Approach a sign or cabin'}
          >
            {nearbyStop?.kind === 'board' ? <Signpost size={18} aria-hidden="true" /> : <DoorOpen size={18} aria-hidden="true" />}
            <span>{nearbyStop?.kind === 'board' ? 'Read sign' : 'Enter cabin'}</span>
            <kbd aria-hidden="true">E</kbd>
          </button>
          <MovementButton direction={-1} movement={movement} />
          <MovementButton direction={1} movement={movement} />
        </div>
      </footer>

      {openStop && <StopDialog stop={openStop} onClose={() => setOpenStop(null)} />}
      <p className="sr-only" role="status">
        {started && nearbyStop ? `Near ${nearbyStop.name}. Press E to ${nearbyStop.action.toLowerCase()}.` : ''}
      </p>
    </main>
  )
}
