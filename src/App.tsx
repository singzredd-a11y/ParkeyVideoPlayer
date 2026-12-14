import { useEffect, useId, useRef, useState, type ChangeEvent, type PointerEvent, type ReactNode } from 'react'

const paths = {
  logo: <><rect x="3" y="4" width="18" height="16" rx="5"/><path d="m10 8 6 4-6 4z" fill="currentColor" strokeLinejoin="round"/></>,
  grid: <><rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/></>,
  list: <><path d="M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1"/></>,
  heart: <path d="M20.8 5.9a5 5 0 0 0-7.1 0L12 7.6l-1.7-1.7a5 5 0 0 0-7.1 7.1l1.7 1.7 7.1 7.1 7.1-7.1 1.7-1.7a5 5 0 0 0 0-7.1Z"/>,
  settings: <><path d="M9.8 3.6c.2-.9.7-1.1 1.2-1.1h2c.5 0 1 .2 1.2 1.1l.4 1.5 1.6.9 1.5-.4c.7-.2 1.2 0 1.5.5l1 1.7c.3.6.2 1.1-.3 1.6l-1.1 1.1v1.9l1.1 1.1c.5.5.6 1 .3 1.6l-1 1.7c-.3.5-.8.7-1.5.5l-1.5-.4-1.6.9-.4 1.5c-.2.9-.7 1.1-1.2 1.1h-2c-.5 0-1-.2-1.2-1.1l-.4-1.5-1.6-.9-1.5.4c-.7.2-1.2 0-1.5-.5l-1-1.7c-.3-.6-.2-1.1.3-1.6l1.1-1.1v-1.9l-1.1-1.1c-.5-.5-.6-1-.3-1.6l1-1.7c.3-.5.8-.7 1.5-.5l1.5.4 1.6-.9z" transform="translate(0 .55)"/><circle cx="12" cy="12" r="3"/></>,
  search: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4.5 4.5"/></>,
  plus: <path d="M12 5v14M5 12h14"/>,
  play: <path d="m8 4 13 8-13 8z" fill="currentColor" strokeLinejoin="round"/>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  sort: <><path d="M5 4v16m-3-3 3 3 3-3M11 5h10M11 10h7M11 15h4"/></>,
  down: <path d="m6 9 6 6 6-6"/>,
  dots: <><circle cx="5" cy="12" r="1" fill="currentColor"/><circle cx="12" cy="12" r="1" fill="currentColor"/><circle cx="19" cy="12" r="1" fill="currentColor"/></>,
  x: <path d="m6 6 12 12M18 6 6 18"/>,
  film: <><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7 3v18M17 3v18M3 8h4m-4 8h4m10-8h4m-4 8h4M7 12h10"/></>,
  sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19m0-14-1.5 1.5m-11 11L5 19"/></>,
  moon: <path d="M21 13.1A9 9 0 0 1 10.9 3 9 9 0 1 0 21 13.1Z"/>,
  monitor: <><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/></>,
  check: <path d="m5 12 4 4L19 6"/>,
  info: <><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8v.1"/></>,
  edit: <><path d="m14 5 5 5M4 20l4-1L20 7a2.8 2.8 0 0 0-4-4L4 15z"/></>,
  trash: <><path d="M4 6h16m-10 4v7m4-7v7M6 6l1 14h10l1-14M9 6V3h6v3"/></>,
  download: <path d="M12 3v12m-4-4 4 4 4-4M5 16v4h14v-4"/>,
  reset: <><path d="M3 11a9 9 0 1 1 2 7M3 5v6h6"/></>,
  folder: <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>,
  camera: <><path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="3.5"/></>,
  bluetooth: <path d="m6 7 12 10-6 5V2l6 5L6 17"/>,
  inbox: <path d="m3 13 3-8h12l3 8v6H3zm0 0h5l2 3h4l2-3h5"/>,
  back: <path d="m10 5-7 7 7 7m-7-7h18"/>,
  forward: <path d="m14 5 7 7-7 7m7-7H3"/>,
  pause: <path d="M9 5v14m6-14v14" strokeWidth="3"/>,
  previous: <><path d="M5 5v14m13-14L8 12l10 7z" /></>,
  next: <><path d="M19 5v14M6 5l10 7-10 7z" /></>,
  volume: <><path d="M3 9v6h4l5 4V5L7 9zm13-.5a5 5 0 0 1 0 7m2.5-9.5a8.5 8.5 0 0 1 0 12"/></>,
  mute: <path d="M3 9v6h4l5 4V5L7 9zm13 0 5 6m0-6-5 6"/>,
  fullscreen: <path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/>,
}
type IconName = keyof typeof paths
function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">{paths[name]}</svg>
}

type Clip = { id: string; name: string; duration: number; format: string; poster?: string; file?: File; added?: number; dimensions?: string; folder?: string }
type Tab = 'Library' | 'Gallery' | 'Settings'
type Theme = 'light' | 'dark' | 'system'
type Picture = { hue: number; saturation: number; brightness: number; sharpness: number; clarity: number }
type Sort = 'Recently added' | 'Name A–Z' | 'Duration'
type Modal = { kind: 'search' | 'sort' } | { kind: 'options' | 'details' | 'rename' | 'remove' | 'player'; clip: Clip }
const palettes = [
  { id: 'iris', label: 'Iris', color: '#8054e4' },
  { id: 'ocean', label: 'Ocean', color: '#087ab5' },
  { id: 'sage', label: 'Sage', color: '#248164' },
  { id: 'ember', label: 'Ember', color: '#b95338' },
] as const
const defaultPicture: Picture = { hue: 0, saturation: 100, brightness: 100, sharpness: 0, clarity: 0 }
const pictureFields = [
  { key: 'hue', label: 'Hue', min: -180, max: 180, unit: '°' },
  { key: 'saturation', label: 'Saturation', min: 0, max: 200, unit: '%' },
  { key: 'brightness', label: 'Brightness', min: 25, max: 180, unit: '%' },
  { key: 'sharpness', label: 'Sharpness', min: 0, max: 100, unit: '%' },
  { key: 'clarity', label: 'Clarity', min: -50, max: 100, unit: '%' },
] as const
const deviceFolders = [
  { name: 'Camera', icon: 'camera', tint: 'bg-[#eae0fb] text-[#512da1]' },
  { name: 'Bluetooth', icon: 'bluetooth', tint: 'bg-[#deedf9] text-[#145481]' },
  { name: 'Received', icon: 'inbox', tint: 'bg-[#dcefe7] text-[#195c4d]' },
  { name: 'Downloads', icon: 'download', tint: 'bg-[#fae7dc] text-[#8a4226]' },
] as const
const favoritesFolder = '@favorites'
const folderOf = (clip: Clip) => clip.folder || 'Downloads'
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))
const media = (name: string) => `${import.meta.env.BASE_URL}media/${name}`
const samples: Clip[] = [
  ['pines', 'Above the Pines', 24, 'Camera'],
  ['pacific', 'Pacific Drift', 18, 'Camera'],
  ['tokyo', 'Tokyo After Dark', 21, 'Bluetooth'],
  ['form', 'Form & Space', 16, 'Received'],
  ['falls', 'The Quiet Falls', 20, 'Downloads'],
  ['dune', 'Dune Light', 15, 'Downloads'],
].map(([id, name, duration, folder]) => ({ id: String(id), name: String(name), duration: Number(duration), folder: String(folder), poster: media(`${id}.webp`), format: 'MP4', dimensions: '640 × 360' }))
const tabs = [{ label: 'Library', icon: 'grid' }, { label: 'Gallery', icon: 'folder' }, { label: 'Settings', icon: 'settings' }] as const
const sorts: Sort[] = ['Recently added', 'Name A–Z', 'Duration']
const navButton = 'grid h-11 w-11 shrink-0 place-items-center rounded-full transition-colors hover:bg-[var(--subtle)]'
const primary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-5 text-sm font-bold text-white shadow-[0_5px_14px_rgba(105,66,221,.22)] transition hover:bg-[var(--accent-hover)] active:scale-95'
const secondary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 text-sm font-bold transition hover:bg-[var(--subtle)]'
const field = 'min-h-12 w-full rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-4 text-sm text-[var(--ink)] placeholder:text-[var(--muted)]'
const time = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`
const sizeLabel = (bytes: number) => bytes >= 1048576 ? `${(bytes / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`
function saved<T,>(key: string, fallback: T): T {
  try { return JSON.parse(localStorage.getItem(`reel-${key}`) ?? 'null') ?? fallback } catch { return fallback }
}
function usePreference<T,>(key: string, fallback: T) {
  const [value, setValue] = useState(() => saved(key, fallback))
  useEffect(() => { try { localStorage.setItem(`reel-${key}`, JSON.stringify(value)) } catch { /* Storage can be disabled. */ } }, [key, value])
  return [value, setValue] as const
}
function libraryDb() {
  return new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open('reel-library', 1)
    request.onupgradeneeded = () => request.result.createObjectStore('videos', { keyPath: 'id' })
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}
async function libraryRequest(mode: IDBTransactionMode, action: (store: IDBObjectStore) => IDBRequest) {
  const db = await libraryDb()
  try {
    return await new Promise<unknown>((resolve, reject) => {
      const transaction = db.transaction('videos', mode)
      const request = action(transaction.objectStore('videos'))
      transaction.oncomplete = () => resolve(request.result)
      transaction.onabort = transaction.onerror = () => reject(transaction.error)
    })
  } finally { db.close() }
}
function inspectVideo(file: File): Promise<Partial<Clip>> {
  return new Promise(resolve => {
    const video = document.createElement('video')
    const url = URL.createObjectURL(file)
    let metadata: Partial<Clip> = {}
    let cleared = false
    const finish = () => {
      if (cleared) return
      cleared = true
      clearTimeout(timeout)
      URL.revokeObjectURL(url)
      video.removeAttribute('src')
      video.load()
      resolve(metadata)
    }
    const timeout = window.setTimeout(finish, 4500)
    video.muted = true
    video.preload = 'auto'
    video.onloadedmetadata = () => {
      if (Number.isFinite(video.duration)) metadata.duration = video.duration
      if (video.videoWidth) metadata.dimensions = `${video.videoWidth} × ${video.videoHeight}`
    }
    video.onloadeddata = () => {
      if (video.videoWidth) {
        const canvas = document.createElement('canvas')
        canvas.width = 480
        canvas.height = Math.round(480 * video.videoHeight / video.videoWidth)
        try {
          canvas.getContext('2d')?.drawImage(video, 0, 0, canvas.width, canvas.height)
          metadata = { ...metadata, poster: canvas.toDataURL('image/webp', .8) }
        } catch { /* A thumbnail is optional. */ }
      }
      finish()
    }
    video.onerror = finish
    video.src = url
  })
}

function Artwork({ src, className = '' }: { src?: string; className?: string }) {
  const [failed, setFailed] = useState(false)
  return <div className={`grid place-items-center overflow-hidden bg-[#333052] text-[#eee8ff] ${className}`}>
    {src && !failed ? <img src={src} onError={() => setFailed(true)} alt="" className="h-full min-h-0 w-full object-cover" /> : <Icon name="film" size={36} />}
  </div>
}
function Popup({ title, children, onClose, className = '', position }: { title: string; children: ReactNode; onClose: () => void; className?: string; position?: { left: number; top: number } }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current
    const previous = document.activeElement
    dialog?.showModal()
    return () => {
      dialog?.close()
      if (previous instanceof HTMLElement && previous.isConnected) previous.focus()
    }
  }, [])
  return <dialog ref={ref} aria-label={title} onCancel={event => { event.preventDefault(); onClose() }}
    onClick={event => { if (event.target === event.currentTarget && !event.currentTarget.firstElementChild?.contains(event.target as Node)) onClose() }}
    style={position ? { left: position.left, top: position.top } : undefined}
    className={`fixed max-h-[calc(100dvh-2rem)] overflow-auto rounded-[27px] border border-[var(--glass-line)] bg-[var(--glass)] p-0 text-[var(--ink)] shadow-[0_24px_85px_-22px_rgba(25,16,53,.40)] backdrop-blur-2xl backdrop:animate-[veil_.22s_ease-out] backdrop:bg-[#120d21]/35 open:animate-[popup_.36s_cubic-bezier(.18,.85,.3,1.18)_both] ${position ? 'm-0' : 'm-auto'} ${className}`}>
    <div>{children}</div>
  </dialog>
}
function PopupHeader({ title, close }: { title: string; close: () => void }) {
  return <div className="flex items-center justify-between gap-3 px-5 pt-4"><h2 className="text-lg font-extrabold">{title}</h2><button className={navButton} onClick={close} aria-label="Close"><Icon name="x" /></button></div>
}
function MenuRow({ icon, label, onClick, active }: { icon: IconName; label: string; onClick: () => void; active?: boolean }) {
  return <button onClick={onClick} className={`flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-left text-sm font-bold transition hover:bg-[var(--subtle)] ${active ? 'bg-[var(--soft)] text-[var(--accent-ink)]' : ''}`}><Icon name={icon} size={18} />{label}</button>
}
function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (value: boolean) => void; label: string }) {
  return <button type="button" role="switch" aria-checked={checked} aria-label={label} onClick={() => onChange(!checked)} className="flex h-11 w-14 shrink-0 items-center justify-center rounded-full">
    <span className={`relative h-7 w-12 rounded-full transition-colors ${checked ? 'bg-[var(--accent)]' : 'bg-[var(--switch)]'}`}><span className={`absolute top-1 left-1 h-5 w-5 rounded-full bg-white shadow transition-transform ${checked ? 'translate-x-5' : ''}`} /></span>
  </button>
}
type Gesture = {
  id: number; x: number; y: number; left: boolean; height: number; level: number
  direction: 'pending' | 'vertical' | 'horizontal' | 'hold'; hold?: number; repeat?: number
}
function Player({ clip, start, rate, autoplay, picture, previous, next, onProgress, onEnded, close }: {
  clip: Clip; start: number; rate: number; autoplay: boolean; picture: Picture
  previous?: () => void; next?: () => void; onProgress: (seconds: number) => void; onEnded: () => void; close: () => void
}) {
  const [src, setSrc] = useState('')
  const [error, setError] = useState(false)
  const [speed, setSpeed] = useState(rate)
  const [loop, setLoop] = useState(false)
  const [captions, setCaptions] = useState('')
  const [playing, setPlaying] = useState(false)
  const [position, setPosition] = useState(start)
  const [duration, setDuration] = useState(clip.duration)
  const [brightness, setBrightness] = useState(picture.brightness)
  const [volume, setVolume] = usePreference('player-volume', 1)
  const [muted, setMuted] = useState(false)
  const [hint, setHint] = useState('')
  const [nativeFullscreen, setNativeFullscreen] = useState(false)
  const video = useRef<HTMLVideoElement>(null)
  const subtitleInput = useRef<HTMLInputElement>(null)
  const gesture = useRef<Gesture | null>(null)
  const hintTimer = useRef<number>(0)
  const lastTap = useRef<{ at: number; x: number; y: number } | null>(null)
  const detailsId = useId()
  const precision = picture.sharpness / 200
  const clarity = picture.clarity / 100
  const filter = `${precision || clarity ? `url(#${detailsId}) ` : ''}hue-rotate(${picture.hue}deg) saturate(${picture.saturation}%) brightness(${brightness}%)`
  useEffect(() => {
    if (!clip.file) { setSrc(media(`${clip.id}.mp4`)); return }
    const url = URL.createObjectURL(clip.file)
    setSrc(url)
    return () => URL.revokeObjectURL(url)
  }, [clip])
  useEffect(() => () => { if (captions) URL.revokeObjectURL(captions) }, [captions])
  useEffect(() => { if (video.current) video.current.playbackRate = speed }, [speed])
  useEffect(() => { if (video.current) video.current.volume = volume }, [volume])
  useEffect(() => {
    const element = video.current
    const exited = () => setNativeFullscreen(false)
    element?.addEventListener('webkitendfullscreen', exited)
    return () => element?.removeEventListener('webkitendfullscreen', exited)
  }, [error])
  useEffect(() => () => {
    clearTimeout(hintTimer.current)
    clearTimeout(gesture.current?.hold)
    clearInterval(gesture.current?.repeat)
  }, [])
  function feedback(message: string) {
    setHint(message)
    clearTimeout(hintTimer.current)
    hintTimer.current = window.setTimeout(() => setHint(''), 1050)
  }
  function togglePlayback() {
    const element = video.current
    if (!element) return
    if (element.paused) void element.play().catch(() => feedback('Playback unavailable'))
    else element.pause()
  }
  function seek(point: number) {
    const element = video.current
    if (!element || !Number.isFinite(element.duration)) return
    element.currentTime = clamp(point, 0, element.duration)
    setPosition(element.currentTime)
  }
  function adjustVolume(level: number) {
    const element = video.current
    if (!element) return
    element.volume = level
    if (Math.abs(element.volume - level) > .02) {
      feedback('Use your device volume buttons')
      return
    }
    setVolume(level)
    setMuted(false)
    feedback(`Volume ${Math.round(level * 100)}%`)
  }
  function startGesture(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0 || gesture.current) return
    const rect = event.currentTarget.getBoundingClientRect()
    const left = event.clientX - rect.left < rect.width / 2
    const active: Gesture = { id: event.pointerId, x: event.clientX, y: event.clientY, left, height: rect.height, level: left ? brightness : muted ? 0 : volume, direction: 'pending' }
    gesture.current = active
    event.currentTarget.setPointerCapture(event.pointerId)
    active.hold = window.setTimeout(() => {
      active.direction = 'hold'
      lastTap.current = null
      const step = () => { if (video.current) seek(video.current.currentTime + (left ? -2 : 2)) }
      step()
      feedback(left ? 'Rewinding' : 'Fast-forwarding')
      active.repeat = window.setInterval(step, 220)
    }, 420)
  }
  function moveGesture(event: PointerEvent<HTMLDivElement>) {
    const active = gesture.current
    if (!active || active.id !== event.pointerId || active.direction === 'hold') return
    const dx = event.clientX - active.x
    const dy = event.clientY - active.y
    if (active.direction === 'pending' && Math.max(Math.abs(dx), Math.abs(dy)) >= 12) {
      clearTimeout(active.hold)
      lastTap.current = null
      active.direction = Math.abs(dy) > Math.abs(dx) ? 'vertical' : 'horizontal'
    }
    if (active.direction === 'vertical') {
      const delta = -dy / Math.max(130, active.height * .78)
      if (active.left) {
        const level = Math.round(clamp(active.level + delta * 155, 25, 180))
        setBrightness(level)
        feedback(`Brightness ${level}%`)
      } else adjustVolume(clamp(active.level + delta, 0, 1))
    }
  }
  function finishGesture(event: PointerEvent<HTMLDivElement>, canceled = false) {
    const active = gesture.current
    if (!active || active.id !== event.pointerId) return
    gesture.current = null
    clearTimeout(active.hold)
    clearInterval(active.repeat)
    if (canceled) { lastTap.current = null; return }
    if (active.direction === 'horizontal') {
      const dx = event.clientX - active.x
      if (Math.abs(dx) < 48) return
      const navigate = dx < 0 ? next : previous
      if (navigate) navigate()
      else feedback(dx < 0 ? 'Last video in library' : 'First video in library')
    } else if (active.direction === 'pending') {
      const tap = { at: performance.now(), x: event.clientX, y: event.clientY }
      const last = lastTap.current
      if (last && tap.at - last.at < 320 && Math.hypot(tap.x - last.x, tap.y - last.y) < 45) {
        lastTap.current = null
        togglePlayback()
        feedback(playing ? 'Paused' : 'Play')
      } else lastTap.current = tap
    }
  }
  async function fullscreen(event: React.MouseEvent<HTMLButtonElement>) {
    const frame = event.currentTarget.closest<HTMLElement>('[data-player-frame]')
    const element = video.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null
    if (document.fullscreenElement) { await document.exitFullscreen().catch(() => {}); return }
    if (frame?.requestFullscreen) {
      try { await frame.requestFullscreen(); return } catch { /* Fall back to the platform player. */ }
    }
    if (element?.webkitEnterFullscreen) {
      try { element.webkitEnterFullscreen(); setNativeFullscreen(true); return } catch { /* No fullscreen support. */ }
    }
    feedback('Fullscreen unavailable')
  }
  return <>
    <PopupHeader title={clip.name} close={close} />
    <div className="px-4 pt-2 sm:px-5 group-[:fullscreen]:flex-1 group-[:fullscreen]:min-h-0 group-[:fullscreen]:flex group-[:fullscreen]:flex-col">
      <svg width="0" height="0" className="absolute" aria-hidden="true"><defs>
        <filter id={detailsId} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feConvolveMatrix order="3" kernelMatrix={`0 ${-precision} 0 ${-precision} ${1 + precision * 4} ${-precision} 0 ${-precision} 0`} divisor="1" edgeMode="duplicate" preserveAlpha="true" result="sharp" />
          <feGaussianBlur in="sharp" stdDeviation="3" edgeMode="duplicate" result="soft" />
          <feComposite in="sharp" in2="soft" operator="arithmetic" k2={1 + clarity * .5} k3={-clarity * .5} />
        </filter>
      </defs></svg>
      <div className="overflow-hidden rounded-2xl bg-[#13111c] group-[:fullscreen]:flex-1 group-[:fullscreen]:min-h-0 group-[:fullscreen]:flex group-[:fullscreen]:flex-col">
        {error ? <p className="flex aspect-video items-center justify-center p-6 text-center text-sm font-semibold text-white">This browser couldn’t play this video. Try an MP4 (H.264) or WebM file.</p> :
          <div className="relative min-h-36 touch-none select-none group-[:fullscreen]:flex-1 group-[:fullscreen]:min-h-0"
            onPointerDown={startGesture} onPointerMove={moveGesture} onPointerUp={finishGesture}
            onPointerCancel={event => finishGesture(event, true)} onLostPointerCapture={event => finishGesture(event, true)}
            onContextMenu={event => event.preventDefault()}>
            <video ref={video} src={src || undefined} poster={clip.poster} controls={nativeFullscreen} autoPlay={autoplay} loop={loop} muted={muted} playsInline aria-label={clip.name}
              onLoadedMetadata={event => { const element = event.currentTarget; element.volume = volume; element.playbackRate = speed; if (Number.isFinite(element.duration)) setDuration(element.duration); if (start > 0 && start < element.duration - 1) element.currentTime = start }}
              onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
              onTimeUpdate={event => { const seconds = event.currentTarget.currentTime; setPosition(seconds); onProgress(seconds) }}
              onEnded={() => { setPlaying(false); onEnded() }} onError={() => setError(true)}
              style={{ filter }} className="max-h-[58dvh] min-h-36 w-full object-contain group-[:fullscreen]:absolute group-[:fullscreen]:inset-0 group-[:fullscreen]:h-full group-[:fullscreen]:max-h-none group-[:fullscreen]:min-h-0">
              {captions && <track key={captions} src={captions} kind="subtitles" label="Local subtitles" default />}
            </video>
            {hint && <span role="status" className="pointer-events-none absolute top-4 left-1/2 z-10 w-max max-w-[90%] -translate-x-1/2 rounded-full border border-white/35 bg-[#191622]/90 px-4 py-2 text-center text-sm font-bold text-white backdrop-blur-md">{hint}</span>}
          </div>}
        <div className="bg-[#1d1928] px-2 pt-1 pb-2 text-white sm:px-3">
          <div className="flex items-center gap-2 px-2">
            <span className="text-xs font-bold tabular-nums" aria-hidden="true">{time(position)}</span>
            <input type="range" min={0} max={duration || 1} step={.1} value={Math.min(position, duration || 0)} disabled={error || !duration} onChange={event => seek(Number(event.target.value))} aria-label="Seek video" aria-valuetext={`${time(position)} of ${time(duration)}`} className="h-11 min-w-0 flex-1 cursor-pointer accent-[#bb9aff]" />
            <span className="text-xs font-bold tabular-nums" aria-hidden="true">{time(duration)}</span>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-x-1">
            <div className="flex items-center">
              <button className={`${navButton} hover:bg-white/15 disabled:text-[#aba3bd]`} aria-label="Previous video" onClick={previous} disabled={!previous}><Icon name="previous" size={17} /></button>
              <button className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-[#221830] hover:bg-[#eee6ff] disabled:bg-[#aba3bd]" onClick={togglePlayback} disabled={error} aria-label={playing ? 'Pause' : 'Play'}><Icon name={playing ? 'pause' : 'play'} size={19} /></button>
              <button className={`${navButton} hover:bg-white/15 disabled:text-[#aba3bd]`} aria-label="Next video" onClick={next} disabled={!next}><Icon name="next" size={17} /></button>
            </div>
            <div className="flex items-center">
              <button className={`${navButton} hover:bg-white/15`} onClick={() => { if (!muted && volume === 0) adjustVolume(.5); else setMuted(!muted) }} aria-label={muted || volume === 0 ? 'Unmute' : 'Mute'}><Icon name={muted || volume === 0 ? 'mute' : 'volume'} size={18} /></button>
              <input type="range" min={0} max={1} step={.01} value={muted ? 0 : volume} onChange={event => adjustVolume(Number(event.target.value))} aria-label="Video volume" aria-valuetext={`${Math.round((muted ? 0 : volume) * 100)}%`} className="hidden h-11 w-20 cursor-pointer accent-[#bb9aff] min-[420px]:block" />
              <button className={`${navButton} hover:bg-white/15`} onClick={fullscreen} aria-label="Toggle fullscreen"><Icon name="fullscreen" size={18} /></button>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2 py-3">
        <label className={`${secondary} cursor-pointer`}>Speed <select value={speed} onChange={event => setSpeed(Number(event.target.value))} className="bg-[var(--surface)] text-sm" aria-label="Playback speed">{[.5, .75, 1, 1.25, 1.5, 2].map(value => <option key={value} value={value}>{value}×</option>)}</select></label>
        <button className={secondary} aria-pressed={loop} onClick={() => setLoop(!loop)}><Icon name="reset" size={17} /> {loop ? 'Loop on' : 'Loop off'}</button>
        <button className={secondary} onClick={() => captions ? setCaptions('') : subtitleInput.current?.click()}>{captions ? 'Remove subtitles' : 'Add subtitles'}</button>
        <input ref={subtitleInput} type="file" accept=".vtt,text/vtt" hidden onChange={event => { if (event.target.files?.[0]) setCaptions(URL.createObjectURL(event.target.files[0])); event.target.value = '' }} />
        <details className="w-full rounded-xl text-sm text-[var(--muted)]"><summary className="min-h-11 cursor-pointer py-3 font-bold">Player gestures</summary><p className="pb-2 leading-6">Swipe up or down on the left for video brightness or on the right for volume. Double-tap to play or pause. Hold the left or right side to rewind or fast-forward. Swipe left for the next video or right for the previous one.</p></details>
      </div>
    </div>
  </>
}

export default function App() {
  const [tab, setTab] = useState<Tab>('Library')
  const [theme, setTheme] = usePreference<Theme>('theme', 'light')
  const [palette, setPalette] = usePreference<(typeof palettes)[number]['id']>('palette', 'iris')
  const [picture, setPicture] = usePreference<Picture>('picture', defaultPicture)
  const [folder, setFolder] = useState<string | null>(null)
  const [systemDark, setSystemDark] = useState(() => matchMedia('(prefers-color-scheme: dark)').matches)
  const [favorites, setFavorites] = usePreference<string[]>('favorites', [])
  const [hidden, setHidden] = usePreference<string[]>('hidden', [])
  const [names, setNames] = usePreference<Record<string, string>>('names', {})
  const [progress, setProgress] = usePreference<Record<string, number>>('progress', { pines: 10 })
  const [last, setLast] = usePreference('last', 'pines')
  const [resume, setResume] = usePreference('resume', true)
  const [autoplay, setAutoplay] = usePreference('autoplay', true)
  const [rate, setRate] = usePreference('rate', 1)
  const [layout, setLayout] = usePreference<'grid' | 'list'>('layout', 'grid')
  const [sort, setSort] = usePreference<Sort>('sort', 'Recently added')
  const [imported, setImported] = useState<Clip[]>([])
  const [modal, setModal] = useState<Modal | null>(null)
  const [anchor, setAnchor] = useState<{ left: number; top: number }>()
  const [query, setQuery] = useState('')
  const [newName, setNewName] = useState('')
  const [status, setStatus] = useState('')
  const [dragging, setDragging] = useState(false)
  const [busy, setBusy] = useState(false)
  const [playStart, setPlayStart] = useState(0)
  const input = useRef<HTMLInputElement>(null)
  const folderInput = useRef<HTMLInputElement>(null)
  const galleryHeading = useRef<HTMLHeadingElement>(null)
  const focusGallery = useRef(false)
  const dragDepth = useRef(0)
  const temporaryFiles = useRef(new Set<string>())
  const dark = theme === 'dark' || (theme === 'system' && systemDark)
  const clips = [...imported, ...samples].filter(clip => !hidden.includes(clip.id)).map(clip => ({ ...clip, name: names[clip.id] || clip.name }))
  const featured = clips.find(clip => clip.id === last && progress[clip.id] > 0 && (!clip.duration || progress[clip.id] < clip.duration - 1))
    ?? clips.find(clip => progress[clip.id] > 0 && (!clip.duration || progress[clip.id] < clip.duration - 1))
  const library = [...clips].sort((a, b) =>
    sort === 'Name A–Z' ? a.name.localeCompare(b.name) : sort === 'Duration' ? b.duration - a.duration : (b.added ?? 0) - (a.added ?? 0))
  const sorted = tab === 'Gallery' && folder ? library.filter(clip => folder === favoritesFolder ? favorites.includes(clip.id) : folderOf(clip) === folder) : library
  const folders = [...deviceFolders, ...Array.from(new Set(clips.map(folderOf))).filter(name => !deviceFolders.some(item => item.name === name))
    .map(name => ({ name, icon: 'folder' as const, tint: 'bg-[var(--soft)] text-[var(--accent-ink)]' }))]
  const matches = library.filter(clip => `${clip.name} ${clip.format} ${folderOf(clip)} ${clip.file?.name ?? ''}`.toLowerCase().includes(query.trim().toLowerCase()))
  const playingIndex = modal?.kind === 'player' ? library.findIndex(clip => clip.id === modal.clip.id) : -1
  useEffect(() => {
    if (tab === 'Gallery' && focusGallery.current) {
      focusGallery.current = false
      galleryHeading.current?.focus()
    }
  }, [folder, tab])
  useEffect(() => {
    const mq = matchMedia('(prefers-color-scheme: dark)')
    const update = () => setSystemDark(mq.matches)
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])
  useEffect(() => {
    let active = true
    libraryRequest('readonly', store => store.getAll()).then(result => { if (active) setImported(current => [...current, ...(result as Clip[]).filter(clip => !current.some(item => item.id === clip.id))]) }).catch(() => { /* Imports can still be played for this session. */ })
    return () => { active = false }
  }, [])
  useEffect(() => {
    if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return
    const cacheApp = async () => {
      try {
        const registration = await navigator.serviceWorker.register(`${import.meta.env.BASE_URL}reel-offline.js`)
        await navigator.serviceWorker.ready
        registration.active?.postMessage({
          type: 'reel-cache-app',
          urls: [location.href, ...performance.getEntriesByType('resource').map(entry => entry.name),
            media('hero.webp'), ...samples.flatMap(clip => [media(`${clip.id}.webp`), media(`${clip.id}.mp4`)])],
        })
      } catch { /* Playback from local files does not depend on the service worker. */ }
    }
    void cacheApp()
  }, [])
  useEffect(() => {
    if (!status || busy) return
    const timeout = setTimeout(() => setStatus(''), 5500)
    return () => clearTimeout(timeout)
  }, [status, busy])
  useEffect(() => {
    const handle = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setQuery('')
        setModal({ kind: 'search' })
      }
    }
    window.addEventListener('keydown', handle)
    return () => window.removeEventListener('keydown', handle)
  }, [])
  async function importVideos(files: FileList | File[], preferFolder = tab === 'Gallery' && folder !== favoritesFolder ? folder : null) {
    if (busy) return
    const accepted = Array.from(files).filter(file => file.type.startsWith('video/') || /\.(mp4|m4v|mov|webm|ogv|mkv|avi|mpeg|mpg)$/i.test(file.name))
    if (!accepted.length) { setStatus('No video files found.'); return }
    setBusy(true)
    setStatus(`Importing ${accepted.length} ${accepted.length === 1 ? 'video' : 'videos'}…`)
    let temporary = 0
    const additions = await Promise.all(accepted.map(async (file, index) => {
      const root = file.webkitRelativePath.includes('/') ? file.webkitRelativePath.split('/')[0] : ''
      const location = root ? deviceFolders.find(item => item.name.toLowerCase() === root.toLowerCase())?.name ?? (root === favoritesFolder ? `Folder ${root}` : root) : preferFolder ?? 'Downloads'
      const clip = { id: crypto.randomUUID(), name: file.name.replace(/\.[^.]+$/, ''), file, added: Date.now() - index, duration: 0, format: file.name.includes('.') ? file.name.split('.').pop()!.toUpperCase() : 'VIDEO', folder: location, ...await inspectVideo(file) }
      try { await libraryRequest('readwrite', store => store.put(clip)) } catch { temporaryFiles.current.add(clip.id); temporary++ }
      return clip
    }))
    setImported(current => [...additions, ...current])
    if (accepted.some(file => file.webkitRelativePath)) {
      setTab('Gallery')
      setFolder(additions[0].folder)
    } else if (tab === 'Gallery' && !preferFolder) setFolder('Downloads')
    else if (tab !== 'Gallery') setTab('Library')
    setBusy(false)
    setStatus(temporary ? `Imported ${accepted.length}. ${temporary} could only be kept for this session.` : `${accepted.length === 1 ? 'Video' : `${accepted.length} videos`} added to your library.`)
  }
  function play(clip: Clip, from: 'default' | 'start' | 'resume' = 'default') {
    setPlayStart(from === 'start' || (from === 'default' && !resume) ? 0 : progress[clip.id] ?? 0)
    setLast(clip.id)
    setModal({ kind: 'player', clip })
  }
  function favorite(clip: Clip) {
    const already = favorites.includes(clip.id)
    setFavorites(current => already ? current.filter(id => id !== clip.id) : [...current, clip.id])
    setStatus(already ? 'Removed from favorites.' : 'Added to favorites.')
  }
  function popup(event: React.MouseEvent<HTMLButtonElement>, next: Modal) {
    const rect = event.currentTarget.getBoundingClientRect()
    const height = next.kind === 'sort' ? 160 : 332
    setAnchor({ left: Math.max(12, Math.min(rect.right - 238, window.innerWidth - 250)), top: Math.max(12, rect.bottom + height + 10 < window.innerHeight ? rect.bottom + 8 : rect.top - height - 8) })
    setModal(next)
  }
  async function remove(clip: Clip) {
    try {
      if (clip.file) {
        if (!temporaryFiles.current.delete(clip.id)) await libraryRequest('readwrite', store => store.delete(clip.id))
        setImported(items => items.filter(item => item.id !== clip.id))
      } else setHidden(items => [...items, clip.id])
      setStatus('Removed from your library.')
      setModal(null)
    } catch { setStatus('Couldn’t remove this video from storage.') }
  }
  const close = () => setModal(null)
  function showFolder(name: string | null) {
    focusGallery.current = true
    setFolder(name)
  }
  const title = tab === 'Library' ? 'Video Library' : tab === 'Gallery' && folder ? (folder === favoritesFolder ? 'Favorites' : folder) : tab
  return <div data-theme={dark ? 'dark' : 'light'} data-palette={palette} className="min-h-dvh bg-[var(--page)] text-[var(--ink)] transition-colors duration-300"
    onDragEnter={event => { if (event.dataTransfer.types.includes('Files')) { event.preventDefault(); dragDepth.current++; setDragging(true) } }}
    onDragOver={event => { if (event.dataTransfer.types.includes('Files')) event.preventDefault() }}
    onDragLeave={() => { dragDepth.current = Math.max(0, dragDepth.current - 1); if (dragDepth.current === 0) setDragging(false) }}
    onDrop={event => { if (event.dataTransfer.files.length) { event.preventDefault(); dragDepth.current = 0; setDragging(false); void importVideos(event.dataTransfer.files) } }}>
    <header className="border-b border-[var(--line)] bg-[var(--header)]">
      <div className="mx-auto flex h-[72px] max-w-[1256px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <button onClick={() => setTab('Library')} aria-label="Reel home" className="flex min-h-11 items-center gap-3 rounded-xl">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-linear-to-br from-[var(--accent)] to-[var(--accent-hover)] text-white shadow-[0_3px_9px_rgba(30,21,60,.22)]"><Icon name="logo" size={23} /></span>
          <span className="text-[23px] leading-none font-extrabold tracking-[-.075em]">reel<span className="text-[var(--accent-ink)]">.</span></span>
        </button>
        <span className="flex h-8 items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 text-xs font-bold text-[var(--muted)]"><span className="h-2 w-2 rounded-full bg-[#36a878] ring-3 ring-[#36a878]/15" /> On device</span>
      </div>
    </header>
    <main key={`${tab}${tab === 'Gallery' ? folder ?? '' : ''}`} className="mx-auto max-w-[1256px] animate-[view-in_.29s_ease-out_both] px-5 pt-9 pb-32 sm:px-8 sm:pt-10 lg:px-12">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-x-5 gap-y-4">
        <div className="min-w-0">
          {tab === 'Gallery' && folder ? <button className="mb-1 flex min-h-11 items-center gap-2 rounded-xl text-sm font-extrabold text-[var(--accent-ink)]" onClick={() => showFolder(null)}><Icon name="back" size={17} /> All folders</button> : <div className="mb-2 text-xs leading-5 font-extrabold tracking-[.17em] text-[var(--accent-ink)] uppercase">Your personal cinema</div>}
          <h1 ref={tab === 'Gallery' ? galleryHeading : undefined} tabIndex={tab === 'Gallery' ? -1 : undefined} className="text-[38px] leading-[1.08] font-extrabold tracking-[-.062em] wrap-break-word sm:text-[49px]">{title}</h1>
          <p className="mt-3 text-sm leading-6 font-medium text-[var(--muted)] sm:text-[15px]">{tab === 'Library' ? 'All your videos, right where you left them.' : tab === 'Gallery' ? folder === favoritesFolder ? 'The videos you’ve marked as favorites.' : folder ? 'Browse videos in this folder.' : 'Browse sample device folders and any folders you import.' : 'Make Reel work the way you watch.'}</p>
        </div>
        {tab === 'Library' && <button onClick={() => input.current?.click()} disabled={busy} className={`${primary} mb-0.5 disabled:cursor-wait`}><Icon name="plus" size={19} /> Import videos</button>}
        {tab === 'Gallery' && folder !== favoritesFolder && <button onClick={() => (folder ? input : folderInput).current?.click()} disabled={busy} className={`${primary} mb-0.5 disabled:cursor-wait`}><Icon name={folder ? 'plus' : 'folder'} size={19} /> {folder ? 'Import videos here' : 'Import a folder'}</button>}
      </div>
      {tab === 'Library' && featured && <section aria-labelledby="continue-title" className="mb-8">
        <h2 id="continue-title" className="mb-3 flex items-center gap-2.5 text-lg font-extrabold tracking-[-.03em]"><Icon name="clock" size={19} /> Continue watching</h2>
        <div className="relative isolate flex min-h-[244px] items-center overflow-hidden rounded-[24px] bg-[#192420] text-white shadow-[0_10px_25px_-18px_#1c2b23] sm:min-h-[258px]">
          <Artwork key={featured.id} src={featured.id === 'pines' ? media('hero.webp') : featured.poster} className="absolute inset-0 -z-20 [&_img]:object-[center_48%]" />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(9,17,16,.93)_0%,rgba(9,17,16,.76)_32%,rgba(9,17,16,.18)_72%,rgba(9,17,16,.03)_100%)]" />
          <div className="w-full max-w-[420px] px-6 py-6 sm:px-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-[#202c29]/80 px-2.5 py-1 text-xs font-bold tracking-[.055em]"><span className="h-1.5 w-1.5 rounded-full bg-[#bb9aff]" /> UP NEXT</span>
            <h3 className="mt-2.5 text-[30px] leading-tight font-extrabold tracking-[-.05em] sm:text-[38px]">{featured.name}</h3>
            <p className="mt-1 text-sm font-semibold text-[#eceeec]">{featured.format}{featured.duration > 0 && `  ·  ${time(featured.duration)}`}{!featured.file && '  ·  Sample video'}</p>
            <div className="mt-5 flex flex-wrap items-center gap-3.5">
              <button onClick={() => play(featured, 'resume')} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 text-sm font-extrabold text-[#231c2c] transition hover:bg-[#eee6ff] active:scale-95"><Icon name="play" size={16} /> Resume</button>
              <span className="text-sm font-bold text-[#f0edf4]">{featured.duration ? `${time(Math.max(0, featured.duration - progress[featured.id]))} left` : time(progress[featured.id])}</span>
            </div>
          </div>
          <div className="absolute inset-x-0 bottom-0 h-1 bg-white/25" role="progressbar" aria-label="Video watched" aria-valuenow={featured.duration ? Math.min(100, Math.round(progress[featured.id] / featured.duration * 100)) : undefined}>
            <div className="h-full bg-[#ae8afd]" style={{ width: featured.duration ? `${Math.min(100, progress[featured.id] / featured.duration * 100)}%` : '0%' }} />
          </div>
        </div>
      </section>}
      {tab === 'Gallery' && !folder ? <section aria-labelledby="folder-title">
        <div className="mb-4 flex flex-wrap items-center gap-2.5">
          <h2 id="folder-title" className="text-[21px] font-extrabold tracking-[-.045em]">Device folders</h2>
          <span className="rounded-full bg-[var(--soft)] px-2.5 py-1 text-xs font-bold text-[var(--accent-ink)]">{folders.length} folders</span>
        </div>
        <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-4">
          {folders.map(item => {
            const children = library.filter(clip => folderOf(clip) === item.name)
            return <button key={item.name} onClick={() => showFolder(item.name)} className="group min-w-0 overflow-hidden rounded-[22px] border border-[var(--line)] bg-[var(--surface)] text-left transition hover:border-[var(--hover-line)] hover:shadow-md active:scale-[.98]">
              <div className={`relative flex h-32 items-end overflow-hidden px-4 py-3 ${item.tint}`}>
                {children[0]?.poster && <Artwork key={children[0].id} src={children[0].poster} className="absolute inset-0 transition-transform duration-500 group-hover:scale-105" />}
                <span className="relative grid size-11 place-items-center rounded-[14px] bg-[var(--surface)] text-[var(--accent-ink)] shadow-sm"><Icon name={item.icon} size={21} /></span>
              </div>
              <div className="flex items-center justify-between gap-2 px-4 py-3.5">
                <div className="min-w-0"><span className="block truncate text-base font-extrabold">{item.name}</span><span className="mt-1 block text-sm text-[var(--muted)]">{children.length} {children.length === 1 ? 'video' : 'videos'}</span></div><Icon name="forward" size={17} />
              </div>
            </button>
          })}
        </div>
        <button onClick={() => showFolder(favoritesFolder)} className="mt-5 flex min-h-16 w-full items-center gap-3 rounded-[20px] border border-[var(--line)] bg-[var(--surface)] px-4 py-3 text-left transition hover:border-[var(--hover-line)]">
          <span className="grid size-10 shrink-0 place-items-center rounded-[13px] bg-[var(--soft)] text-[var(--accent-ink)]"><Icon name="heart" size={19} /></span>
          <span className="flex-1 text-sm font-extrabold">Favorites</span>
          <span className="text-sm text-[var(--muted)]">{library.filter(clip => favorites.includes(clip.id)).length} saved</span><Icon name="forward" size={17} />
        </button>
        <p className="mt-4 text-sm leading-6 text-[var(--muted)]">Sample folders contain bundled clips. Reel only accesses device files and folders you choose to import.</p>
      </section> : tab !== 'Settings' ? <section aria-labelledby="videos-title">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 id="videos-title" className="text-[21px] font-extrabold tracking-[-.045em]">{tab === 'Library' ? 'All videos' : folder === favoritesFolder ? 'Saved videos' : 'In this folder'}</h2>
            <span className="rounded-full bg-[var(--soft)] px-2.5 py-1 text-xs font-bold text-[var(--accent-ink)]">{sorted.length} {sorted.length === 1 ? 'video' : 'videos'}</span>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={event => popup(event, { kind: 'sort' })} aria-haspopup="dialog" aria-expanded={modal?.kind === 'sort'} className={secondary}><Icon name="sort" size={17} /><span>{sort}</span><Icon name="down" size={14} /></button>
            <div className="inline-flex rounded-full border border-[var(--line)] bg-[var(--surface)]" aria-label="Video layout" role="group">
              {(['grid', 'list'] as const).map(item => <button key={item} aria-label={`${item === 'grid' ? 'Grid' : 'List'} view`} aria-pressed={layout === item} onClick={() => setLayout(item)} className={`${navButton} ${layout === item ? 'bg-[var(--soft)] text-[var(--accent-ink)]' : 'text-[var(--muted)]'}`}><Icon name={item} size={17} /></button>)}
            </div>
          </div>
        </div>
        {sorted.length ? <div className={layout === 'grid' ? 'grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3' : 'grid grid-cols-1 gap-2.5'}>
          {sorted.map(clip => <article key={clip.id} className={`group relative min-w-0 overflow-hidden rounded-[20px] border border-[var(--line)] bg-[var(--surface)] transition hover:border-[var(--hover-line)] ${layout === 'list' ? 'flex items-center' : ''}`}>
            <button onClick={() => play(clip)} aria-label={`Play ${clip.name}`} className={`relative block shrink-0 overflow-hidden focus-visible:-outline-offset-4 ${layout === 'list' ? 'm-2.5 aspect-video w-[96px] rounded-xl sm:w-[145px]' : 'aspect-[2.05] w-full'}`}>
              <Artwork src={clip.poster} className="absolute inset-0 transition-transform duration-500 group-hover:scale-[1.045]" />
              <span className="absolute inset-0 grid place-items-center bg-black/0 transition group-hover:bg-black/15"><span className="grid h-11 w-11 scale-90 place-items-center rounded-full border border-white/50 bg-[#141022]/65 text-white opacity-0 backdrop-blur-md transition group-hover:scale-100 group-hover:opacity-100 group-focus-within:opacity-100"><Icon name="play" size={19} /></span></span>
              {clip.duration > 0 && <span className="absolute right-2.5 bottom-2.5 rounded-md bg-[#141321]/85 px-1.5 py-[3px] text-xs font-extrabold text-white">{time(clip.duration)}</span>}
            </button>
            <div className="flex min-w-0 flex-1 items-center justify-between gap-2 py-2 pr-2.5 pl-3.5 sm:pl-4">
              <div className="min-w-0"><h3 className="truncate text-[15px] font-extrabold tracking-[-.025em]">{clip.name}</h3><p className="mt-0.5 truncate text-sm font-medium text-[var(--muted)]">{clip.format} <span aria-hidden="true">·</span> {clip.file ? sizeLabel(clip.file.size) : 'Sample video'}</p></div>
              <div className="flex shrink-0 items-center">
                {favorites.includes(clip.id) && <span className="text-[var(--accent-ink)]"><Icon name="heart" size={15} /></span>}
                <button onClick={event => popup(event, { kind: 'options', clip })} className={navButton} aria-label={`Options for ${clip.name}`} aria-haspopup="dialog" aria-expanded={modal?.kind === 'options' && modal.clip.id === clip.id}><Icon name="dots" size={19} /></button>
              </div>
            </div>
          </article>)}
        </div> : <div className="grid justify-items-center rounded-3xl border border-[var(--line)] bg-[var(--surface)] px-6 py-14 text-center">
          <span className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-[var(--soft)] text-[var(--accent-ink)]"><Icon name={tab === 'Gallery' && folder === favoritesFolder ? 'heart' : 'film'} size={24} /></span>
          <h3 className="text-lg font-extrabold">{tab === 'Gallery' ? folder === favoritesFolder ? 'No favorites yet' : 'This folder is empty' : 'Your library is empty'}</h3>
          <p className="mt-2 mb-5 text-sm text-[var(--muted)]">{tab === 'Gallery' && folder === favoritesFolder ? 'Use a video’s options menu to add it to Favorites.' : 'Import a video or drop a file here to start watching.'}</p>
          <button className={secondary} onClick={() => tab === 'Gallery' && folder === favoritesFolder ? setTab('Library') : input.current?.click()}>{tab === 'Gallery' && folder === favoritesFolder ? 'Browse library' : 'Import videos'}</button>
        </div>}
      </section> : <div className="grid max-w-[760px] gap-4">
        <section className="rounded-[24px] border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6">
          <h2 className="text-lg font-extrabold">Appearance</h2><p className="mt-1 text-sm text-[var(--muted)]">Choose a light or dark appearance and a color theme.</p>
          <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3" role="group" aria-label="App theme">
            {([{ name: 'light', icon: 'sun' }, { name: 'dark', icon: 'moon' }, { name: 'system', icon: 'monitor' }] as const).map(item => <button key={item.name} onClick={() => setTheme(item.name)} aria-pressed={theme === item.name} className={`grid min-h-21 place-content-center justify-items-center gap-2 rounded-2xl border px-2 py-3 text-sm font-bold capitalize transition ${theme === item.name ? 'border-[var(--hover-line)] bg-[var(--soft)] text-[var(--accent-ink)]' : 'border-[var(--line)] bg-[var(--page)] hover:bg-[var(--subtle)]'}`}><Icon name={item.icon} />{item.name}</button>)}
          </div>
          <h3 className="mt-5 text-sm font-extrabold" id="palette-title">Color theme</h3>
          <div className="mt-2 grid grid-cols-2 gap-2 min-[460px]:grid-cols-4 sm:gap-3" role="group" aria-labelledby="palette-title">
            {palettes.map(item => <button key={item.id} onClick={() => setPalette(item.id)} aria-pressed={palette === item.id} className={`flex min-h-14 items-center justify-center gap-2 rounded-2xl border px-2 text-sm font-bold transition ${palette === item.id ? 'border-[var(--hover-line)] bg-[var(--soft)] text-[var(--accent-ink)]' : 'border-[var(--line)] bg-[var(--page)] hover:bg-[var(--subtle)]'}`}><span aria-hidden="true" className="grid size-5 shrink-0 place-items-center rounded-full text-white" style={{ background: item.color }}>{palette === item.id && <Icon name="check" size={13} />}</span>{item.label}</button>)}
          </div>
        </section>
        <section className="rounded-[24px] border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div><h2 className="text-lg font-extrabold">Video adjustments</h2><p className="mt-1 text-sm leading-6 text-[var(--muted)]">Adjust playback without changing the original file.</p></div>
            <button className={secondary} onClick={() => setPicture(defaultPicture)}><Icon name="reset" size={17} /> Reset</button>
          </div>
          <div className="mt-4 grid gap-x-5 sm:grid-cols-2">
            {pictureFields.map(item => <label key={item.key} className="block border-t border-[var(--line)] pt-3">
              <span className="flex items-center justify-between gap-3 text-sm font-bold"><span>{item.label}</span><span aria-hidden="true" className="text-[var(--accent-ink)] tabular-nums">{picture[item.key]}{item.unit}</span></span>
              <input type="range" min={item.min} max={item.max} value={picture[item.key]} aria-label={item.label} aria-valuetext={`${picture[item.key]}${item.unit}`} onChange={event => setPicture(current => ({ ...current, [item.key]: Number(event.target.value) }))} className="h-11 w-full cursor-pointer accent-[var(--accent)]" />
            </label>)}
          </div>
        </section>
        <section className="rounded-[24px] border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6">
          <h2 className="mb-2 text-lg font-extrabold">Playback</h2>
          <div className="flex justify-between gap-4 border-b border-[var(--line)] py-3"><div><p className="text-sm font-extrabold">Resume playback</p><p className="mt-1 text-sm text-[var(--muted)]">Pick up where you last stopped.</p></div><Toggle checked={resume} onChange={setResume} label="Resume playback" /></div>
          <div className="flex justify-between gap-4 border-b border-[var(--line)] py-3"><div><p className="text-sm font-extrabold">Play on open</p><p className="mt-1 text-sm text-[var(--muted)]">Start playing when you open a video.</p></div><Toggle checked={autoplay} onChange={setAutoplay} label="Play on open" /></div>
          <label className="flex flex-wrap items-center justify-between gap-3 pt-3 text-sm font-extrabold">Default playback speed <select value={rate} onChange={event => setRate(Number(event.target.value))} className={`${secondary} bg-[var(--surface)]`}>{[.5, .75, 1, 1.25, 1.5, 2].map(value => <option key={value} value={value}>{value}×</option>)}</select></label>
        </section>
        <section className="rounded-[24px] border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6">
          <h2 className="text-lg font-extrabold">Local storage</h2><p className="mt-1 text-sm leading-6 text-[var(--muted)]">{imported.length} imported {imported.length === 1 ? 'video' : 'videos'} · {imported.length ? sizeLabel(imported.reduce((total, clip) => total + (clip.file?.size ?? 0), 0)) : '0 KB'}. Files are kept in this browser and never uploaded. Clearing site data removes the library.</p>
          {!!hidden.length && <button className={`${secondary} mt-4`} onClick={() => { setHidden([]); setStatus('Sample videos restored.') }}><Icon name="reset" size={17} /> Restore sample videos</button>}
        </section>
      </div>}
    </main>
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-10 h-24 bg-linear-to-t from-[var(--page)] to-transparent" />
    <div className="fixed inset-x-0 bottom-[max(19px,env(safe-area-inset-bottom))] z-20 flex items-center justify-center gap-2.5 px-3 sm:gap-3.5">
      <nav aria-label="Main navigation" className="relative isolate flex max-w-full items-center rounded-full border border-[var(--glass-line)] bg-[var(--glass)] p-1.5 shadow-[0_8px_28px_-5px_rgba(30,21,60,.21),inset_0_1px_0_var(--sheen)] backdrop-blur-2xl">
        <span aria-hidden="true" className="pointer-events-none absolute top-1.5 bottom-1.5 left-1.5 -z-10 w-[calc((100%-12px)/3)] rounded-full bg-[var(--soft)] transition-transform duration-[500ms] ease-[cubic-bezier(.24,1.48,.54,1)]" style={{ transform: `translateX(${tabs.findIndex(item => item.label === tab) * 100}%)` }} />
        {tabs.map(item => <button key={item.label} onClick={() => { if (item.label === 'Gallery' && tab === 'Gallery' && folder) showFolder(null); else setTab(item.label) }} aria-current={tab === item.label ? 'page' : undefined} className={`relative flex h-[53px] w-[67px] flex-col items-center justify-center gap-1 rounded-full text-[14px] leading-none font-bold transition-colors min-[380px]:w-[78px] sm:h-[55px] sm:w-[95px] ${tab === item.label ? 'text-[var(--accent-ink)]' : 'text-[var(--muted)] hover:text-[var(--ink)]'}`}>
          <span key={tab === item.label ? 'active' : 'idle'} className={tab === item.label ? 'animate-[icon-pop_.48s_cubic-bezier(.2,.9,.35,1.4)_both]' : ''}><Icon name={item.icon} size={19} /></span>{item.label}
        </button>)}
      </nav>
      <button onClick={() => { setQuery(''); setModal({ kind: 'search' }) }} aria-label="Search videos" aria-haspopup="dialog" aria-keyshortcuts="Control+k Meta+k" title="Search videos (Ctrl/⌘ + K)" className="grid h-[65px] w-[65px] shrink-0 place-items-center rounded-full border border-[var(--glass-line)] bg-[var(--glass)] text-[var(--accent-ink)] shadow-[0_8px_28px_-5px_rgba(30,21,60,.21),inset_0_1px_0_var(--sheen)] backdrop-blur-2xl transition hover:bg-[var(--soft)] active:scale-90 sm:h-[69px] sm:w-[69px]"><Icon name="search" size={24} /></button>
    </div>
    <input ref={input} type="file" accept="video/*,.mkv,.avi,.m4v,.mov" multiple hidden onChange={(event: ChangeEvent<HTMLInputElement>) => { if (event.target.files) void importVideos(event.target.files); event.target.value = '' }} />
    <input ref={element => { folderInput.current = element; element?.setAttribute('webkitdirectory', '') }} type="file" multiple hidden onChange={event => { if (event.target.files?.length) void importVideos(event.target.files); event.target.value = '' }} />
    {dragging && <div className="pointer-events-none fixed inset-3 z-30 grid place-items-center rounded-[32px] border-2 border-dashed border-[var(--accent)] bg-[var(--glass)] backdrop-blur-lg"><div className="grid justify-items-center gap-3 text-xl font-extrabold"><Icon name="plus" size={36} /> Drop videos to import</div></div>}
    {status && <div role="status" className="fixed bottom-[104px] left-1/2 z-30 w-max max-w-[calc(100%-2rem)] -translate-x-1/2 animate-[popup_.3s_ease-out_both] rounded-full border border-[var(--glass-line)] bg-[var(--glass)] px-4 py-2.5 text-center text-sm font-bold shadow-lg backdrop-blur-xl">{status}</div>}
    {modal && <Popup key={`${modal.kind}${'clip' in modal && modal.kind !== 'player' ? modal.clip.id : ''}`} title={modal.kind === 'player' ? modal.clip.name : ({ search: 'Search videos', sort: 'Sort videos', options: 'Video options', details: 'Video details', rename: 'Rename video', remove: 'Remove video' } as const)[modal.kind]}
      onClose={close} position={modal.kind === 'sort' || modal.kind === 'options' ? anchor : undefined}
      className={modal.kind === 'sort' || modal.kind === 'options' ? 'w-[238px]' : modal.kind === 'player' ? 'w-[min(900px,calc(100%-24px))]' : 'w-[min(490px,calc(100%-24px))]'}>
      {modal.kind === 'search' && <>
        <PopupHeader title="Search videos" close={close} />
        <div className="px-5 pt-1 pb-5">
          <label className="relative block"><span className="pointer-events-none absolute top-3.5 left-3.5 text-[var(--muted)]"><Icon name="search" /></span><input type="search" autoFocus aria-label="Search by name, folder, or format" placeholder="Search videos or folders" value={query} onChange={event => setQuery(event.target.value)} className={`${field} pl-11`} /></label>
          <p className="mt-4 mb-1 text-sm font-bold text-[var(--muted)]" role="status">{query.trim() ? `${matches.length} ${matches.length === 1 ? 'result' : 'results'}` : 'In your library'}</p>
          <div className="max-h-[45dvh] overflow-y-auto">
            {matches.length ? matches.map(clip => <button key={clip.id} onClick={() => play(clip)} className="flex min-h-14 w-full items-center gap-3 rounded-xl p-2 text-left transition hover:bg-[var(--subtle)]"><Artwork key={clip.id} src={clip.poster} className="h-9 w-14 shrink-0 rounded-lg [&_svg]:size-5" /><span className="min-w-0 flex-1 truncate text-sm font-extrabold">{clip.name}</span><span className="text-sm text-[var(--muted)]">{clip.format}</span></button>) : <p className="rounded-xl py-5 text-sm text-[var(--muted)]">No videos match your search.</p>}
          </div>
        </div>
      </>}
      {modal.kind === 'sort' && <div className="grid gap-0.5 p-2">{sorts.map(item => <MenuRow key={item} icon={sort === item ? 'check' : 'sort'} label={item} active={sort === item} onClick={() => { setSort(item); close() }} />)}</div>}
      {modal.kind === 'options' && <div className="grid p-2">
        <p className="truncate px-3 pt-2 pb-1 text-sm font-extrabold text-[var(--muted)]">{modal.clip.name}</p>
        <MenuRow icon="play" label="Play from start" onClick={() => play(modal.clip, 'start')} />
        <MenuRow icon="heart" label={favorites.includes(modal.clip.id) ? 'Remove favorite' : 'Add to favorites'} onClick={() => { favorite(modal.clip); close() }} />
        <MenuRow icon="edit" label="Rename" onClick={() => { setNewName(modal.clip.name); setModal({ ...modal, kind: 'rename' }) }} />
        <MenuRow icon="info" label="File details" onClick={() => setModal({ ...modal, kind: 'details' })} />
        {modal.clip.file && <MenuRow icon="download" label="Save a copy" onClick={() => {
          if (!modal.clip.file) return
          const url = URL.createObjectURL(modal.clip.file)
          const link = document.createElement('a'); link.href = url; link.download = modal.clip.file.name; link.click()
          setTimeout(() => URL.revokeObjectURL(url), 1000)
          close()
        }} />}
        <MenuRow icon="trash" label="Remove from library" onClick={() => setModal({ ...modal, kind: 'remove' })} />
      </div>}
      {modal.kind === 'details' && <><PopupHeader title="File details" close={close} /><dl className="grid gap-3 px-5 pt-3 pb-6 text-sm">
        {([['Title', modal.clip.name], ['Folder', folderOf(modal.clip)], ['Source', modal.clip.file ? 'Imported file' : 'Bundled sample'], ['File name', modal.clip.file?.name ?? `${modal.clip.id}.mp4`], ['Format', modal.clip.format], ['Resolution', modal.clip.dimensions ?? 'Unknown'], ['Duration', modal.clip.duration ? time(modal.clip.duration) : 'Unknown'], ...(modal.clip.file ? [['Size', sizeLabel(modal.clip.file.size)]] : [])]).map(([label, value]) => <div key={label} className="flex justify-between gap-4 border-b border-[var(--line)] pb-2"><dt className="shrink-0 font-medium text-[var(--muted)]">{label}</dt><dd className="min-w-0 text-right font-extrabold wrap-break-word">{value}</dd></div>)}
      </dl></>}
      {modal.kind === 'rename' && <><PopupHeader title="Rename video" close={close} /><form className="grid gap-4 px-5 pt-2 pb-5" onSubmit={event => { event.preventDefault(); if (!newName.trim()) return; setNames(current => ({ ...current, [modal.clip.id]: newName.trim() })); close(); setStatus('Video renamed.') }}><input autoFocus aria-label="Video title" value={newName} maxLength={100} onChange={event => setNewName(event.target.value)} className={field} required /><div className="flex justify-end gap-2"><button type="button" className={secondary} onClick={close}>Cancel</button><button type="submit" className={primary}>Save name</button></div></form></>}
      {modal.kind === 'remove' && <><PopupHeader title="Remove from library?" close={close} /><div className="px-5 pt-2 pb-5"><p className="mb-5 text-sm leading-6 text-[var(--muted)]"><strong className="text-[var(--ink)]">{modal.clip.name}</strong> will be removed from Reel. Your original file won’t change.</p><div className="flex justify-end gap-2"><button className={secondary} onClick={close}>Cancel</button><button className={primary} onClick={() => void remove(modal.clip)}>Remove</button></div></div></>}
      {modal.kind === 'player' && <div data-player-frame className="group [&:fullscreen]:flex [&:fullscreen]:flex-col [&:fullscreen]:bg-[var(--page)] [&:fullscreen]:text-[var(--ink)]"><Player key={modal.clip.id} clip={modal.clip} start={playStart} rate={rate} autoplay={autoplay} picture={picture} close={close}
        previous={playingIndex > 0 ? () => play(library[playingIndex - 1]) : undefined}
        next={playingIndex >= 0 && playingIndex < library.length - 1 ? () => play(library[playingIndex + 1]) : undefined}
        onProgress={seconds => { const point = Math.floor(seconds); setProgress(current => current[modal.clip.id] === point ? current : { ...current, [modal.clip.id]: point }) }}
        onEnded={() => setProgress(current => ({ ...current, [modal.clip.id]: 0 }))} /></div>}
    </Popup>}
  </div>
}
