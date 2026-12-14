import { useEffect, useRef, useState, type ChangeEvent, type ReactNode } from 'react'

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
}
type IconName = keyof typeof paths
function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">{paths[name]}</svg>
}

type Clip = { id: string; name: string; duration: number; format: string; poster?: string; file?: File; added?: number; dimensions?: string }
type Tab = 'Library' | 'Favorites' | 'Settings'
type Theme = 'light' | 'dark' | 'system'
type Sort = 'Recently added' | 'Name A–Z' | 'Duration'
type Modal = { kind: 'search' | 'sort' } | { kind: 'options' | 'details' | 'rename' | 'remove' | 'player'; clip: Clip }
const media = (name: string) => `${import.meta.env.BASE_URL}media/${name}`
const samples: Clip[] = [
  ['pines', 'Above the Pines', 24],
  ['pacific', 'Pacific Drift', 18],
  ['tokyo', 'Tokyo After Dark', 21],
  ['form', 'Form & Space', 16],
  ['falls', 'The Quiet Falls', 20],
  ['dune', 'Dune Light', 15],
].map(([id, name, duration]) => ({ id: String(id), name: String(name), duration: Number(duration), poster: media(`${id}.webp`), format: 'MP4', dimensions: '640 × 360' }))
const tabs = [{ label: 'Library', icon: 'grid' }, { label: 'Favorites', icon: 'heart' }, { label: 'Settings', icon: 'settings' }] as const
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
function Player({ clip, start, rate, autoplay, onProgress, onEnded, close }: { clip: Clip; start: number; rate: number; autoplay: boolean; onProgress: (seconds: number) => void; onEnded: () => void; close: () => void }) {
  const [src, setSrc] = useState('')
  const [error, setError] = useState(false)
  const [speed, setSpeed] = useState(rate)
  const [loop, setLoop] = useState(false)
  const [captions, setCaptions] = useState('')
  const video = useRef<HTMLVideoElement>(null)
  const subtitleInput = useRef<HTMLInputElement>(null)
  useEffect(() => {
    if (!clip.file) { setSrc(media(`${clip.id}.mp4`)); return }
    const url = URL.createObjectURL(clip.file)
    setSrc(url)
    return () => URL.revokeObjectURL(url)
  }, [clip])
  useEffect(() => () => { if (captions) URL.revokeObjectURL(captions) }, [captions])
  useEffect(() => { if (video.current) video.current.playbackRate = speed }, [speed])
  return <>
    <PopupHeader title={clip.name} close={close} />
    <div className="px-4 pt-2 sm:px-5">
      <div className="overflow-hidden rounded-2xl bg-[#13111c]">
        {error ? <p className="flex aspect-video items-center justify-center p-6 text-center text-sm font-semibold text-white">This browser couldn’t play this video. Try an MP4 (H.264) or WebM file.</p> :
          <video ref={video} src={src || undefined} poster={clip.poster} controls autoPlay={autoplay} loop={loop} playsInline aria-label={clip.name}
            onLoadedMetadata={event => { const element = event.currentTarget; element.playbackRate = speed; if (start > 0 && start < element.duration - 1) element.currentTime = start }}
            onTimeUpdate={event => onProgress(event.currentTarget.currentTime)} onEnded={onEnded} onError={() => setError(true)} className="max-h-[64dvh] min-h-36 w-full">
            {captions && <track src={captions} kind="subtitles" label="Local subtitles" default />}
          </video>}
      </div>
      <div className="flex flex-wrap items-center gap-2 py-3">
        <label className={`${secondary} cursor-pointer`}>Speed <select value={speed} onChange={event => setSpeed(Number(event.target.value))} className="bg-[var(--surface)] text-sm" aria-label="Playback speed">{[.5, .75, 1, 1.25, 1.5, 2].map(value => <option key={value} value={value}>{value}×</option>)}</select></label>
        <button className={secondary} aria-pressed={loop} onClick={() => setLoop(!loop)}><Icon name="reset" size={17} /> {loop ? 'Loop on' : 'Loop off'}</button>
        <button className={secondary} onClick={() => captions ? setCaptions('') : subtitleInput.current?.click()}>{captions ? 'Remove subtitles' : 'Add subtitles'}</button>
        <input ref={subtitleInput} type="file" accept=".vtt,text/vtt" hidden onChange={event => { if (event.target.files?.[0]) setCaptions(URL.createObjectURL(event.target.files[0])); event.target.value = '' }} />
      </div>
    </div>
  </>
}

export default function App() {
  const [tab, setTab] = useState<Tab>('Library')
  const [theme, setTheme] = usePreference<Theme>('theme', 'light')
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
  const dragDepth = useRef(0)
  const temporaryFiles = useRef(new Set<string>())
  const dark = theme === 'dark' || (theme === 'system' && systemDark)
  const clips = [...imported, ...samples].filter(clip => !hidden.includes(clip.id)).map(clip => ({ ...clip, name: names[clip.id] || clip.name }))
  const featured = clips.find(clip => clip.id === last && progress[clip.id] > 0 && (!clip.duration || progress[clip.id] < clip.duration - 1))
    ?? clips.find(clip => progress[clip.id] > 0 && (!clip.duration || progress[clip.id] < clip.duration - 1))
  const sorted = clips.filter(clip => tab !== 'Favorites' || favorites.includes(clip.id)).sort((a, b) =>
    sort === 'Name A–Z' ? a.name.localeCompare(b.name) : sort === 'Duration' ? b.duration - a.duration : (b.added ?? 0) - (a.added ?? 0))
  const matches = clips.filter(clip => `${clip.name} ${clip.format} ${clip.file?.name ?? ''}`.toLowerCase().includes(query.trim().toLowerCase()))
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
  async function importVideos(files: FileList | File[]) {
    if (busy) return
    const accepted = Array.from(files).filter(file => file.type.startsWith('video/') || /\.(mp4|m4v|mov|webm|ogv|mkv|avi|mpeg|mpg)$/i.test(file.name))
    if (!accepted.length) { setStatus('No video files found.'); return }
    setBusy(true)
    setStatus(`Importing ${accepted.length} ${accepted.length === 1 ? 'video' : 'videos'}…`)
    let temporary = 0
    const additions = await Promise.all(accepted.map(async (file, index) => {
      const clip = { id: crypto.randomUUID(), name: file.name.replace(/\.[^.]+$/, ''), file, added: Date.now() - index, duration: 0, format: file.name.includes('.') ? file.name.split('.').pop()!.toUpperCase() : 'VIDEO', ...await inspectVideo(file) }
      try { await libraryRequest('readwrite', store => store.put(clip)) } catch { temporaryFiles.current.add(clip.id); temporary++ }
      return clip
    }))
    setImported(current => [...additions, ...current])
    setTab('Library')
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
  const title = tab === 'Library' ? 'Video Library' : tab
  return <div data-theme={dark ? 'dark' : 'light'} className="min-h-dvh bg-[var(--page)] text-[var(--ink)] transition-colors duration-300"
    onDragEnter={event => { if (event.dataTransfer.types.includes('Files')) { event.preventDefault(); dragDepth.current++; setDragging(true) } }}
    onDragOver={event => { if (event.dataTransfer.types.includes('Files')) event.preventDefault() }}
    onDragLeave={() => { dragDepth.current = Math.max(0, dragDepth.current - 1); if (dragDepth.current === 0) setDragging(false) }}
    onDrop={event => { if (event.dataTransfer.files.length) { event.preventDefault(); dragDepth.current = 0; setDragging(false); void importVideos(event.dataTransfer.files) } }}>
    <header className="border-b border-[var(--line)] bg-[var(--header)]">
      <div className="mx-auto flex h-[72px] max-w-[1256px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <button onClick={() => setTab('Library')} aria-label="Reel home" className="flex min-h-11 items-center gap-3 rounded-xl">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-linear-to-br from-[#9061fa] to-[#5a32cc] text-white shadow-[0_3px_9px_rgba(102,62,204,.28)]"><Icon name="logo" size={23} /></span>
          <span className="text-[23px] leading-none font-extrabold tracking-[-.075em]">reel<span className="text-[var(--accent-ink)]">.</span></span>
        </button>
        <span className="flex h-8 items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 text-xs font-bold text-[var(--muted)]"><span className="h-2 w-2 rounded-full bg-[#36a878] ring-3 ring-[#36a878]/15" /> On device</span>
      </div>
    </header>
    <main key={tab} className="mx-auto max-w-[1256px] animate-[view-in_.29s_ease-out_both] px-5 pt-9 pb-32 sm:px-8 sm:pt-10 lg:px-12">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-x-5 gap-y-4">
        <div>
          <div className="mb-2 text-xs leading-5 font-extrabold tracking-[.17em] text-[var(--accent-ink)] uppercase">Your personal cinema</div>
          <h1 className="text-[38px] leading-[1.08] font-extrabold tracking-[-.062em] sm:text-[49px]">{title}</h1>
          <p className="mt-3 text-sm leading-6 font-medium text-[var(--muted)] sm:text-[15px]">{tab === 'Library' ? 'All your videos, right where you left them.' : tab === 'Favorites' ? 'The videos you love, in one place.' : 'Make Reel work the way you watch.'}</p>
        </div>
        {tab === 'Library' && <button onClick={() => input.current?.click()} disabled={busy} className={`${primary} mb-0.5 disabled:cursor-wait`}><Icon name="plus" size={19} /> Import videos</button>}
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
      {tab !== 'Settings' ? <section aria-labelledby="videos-title">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 id="videos-title" className="text-[21px] font-extrabold tracking-[-.045em]">{tab === 'Library' ? 'All videos' : 'Saved videos'}</h2>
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
          <span className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-[var(--soft)] text-[var(--accent-ink)]"><Icon name={tab === 'Favorites' ? 'heart' : 'film'} size={24} /></span>
          <h3 className="text-lg font-extrabold">{tab === 'Favorites' ? 'No favorites yet' : 'Your library is empty'}</h3>
          <p className="mt-2 mb-5 text-sm text-[var(--muted)]">{tab === 'Favorites' ? 'Use a video’s options menu to add it to Favorites.' : 'Import a video or drop a file here to start watching.'}</p>
          <button className={secondary} onClick={() => tab === 'Favorites' ? setTab('Library') : input.current?.click()}>{tab === 'Favorites' ? 'Browse library' : 'Import videos'}</button>
        </div>}
      </section> : <div className="grid max-w-[760px] gap-4">
        <section className="rounded-[24px] border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6">
          <h2 className="text-lg font-extrabold">Appearance</h2><p className="mt-1 text-sm text-[var(--muted)]">Choose a theme for Reel.</p>
          <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3" role="group" aria-label="App theme">
            {([{ name: 'light', icon: 'sun' }, { name: 'dark', icon: 'moon' }, { name: 'system', icon: 'monitor' }] as const).map(item => <button key={item.name} onClick={() => setTheme(item.name)} aria-pressed={theme === item.name} className={`grid min-h-21 place-content-center justify-items-center gap-2 rounded-2xl border px-2 py-3 text-sm font-bold capitalize transition ${theme === item.name ? 'border-[var(--hover-line)] bg-[var(--soft)] text-[var(--accent-ink)]' : 'border-[var(--line)] bg-[var(--page)] hover:bg-[var(--subtle)]'}`}><Icon name={item.icon} />{item.name}</button>)}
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
        {tabs.map(item => <button key={item.label} onClick={() => setTab(item.label)} aria-current={tab === item.label ? 'page' : undefined} className={`relative flex h-[53px] w-[67px] flex-col items-center justify-center gap-1 rounded-full text-[14px] leading-none font-bold transition-colors min-[380px]:w-[78px] sm:h-[55px] sm:w-[95px] ${tab === item.label ? 'text-[var(--accent-ink)]' : 'text-[var(--muted)] hover:text-[var(--ink)]'}`}>
          <span key={tab === item.label ? 'active' : 'idle'} className={tab === item.label ? 'animate-[icon-pop_.48s_cubic-bezier(.2,.9,.35,1.4)_both]' : ''}><Icon name={item.icon} size={19} /></span>{item.label}
        </button>)}
      </nav>
      <button onClick={() => { setQuery(''); setModal({ kind: 'search' }) }} aria-label="Search videos" aria-haspopup="dialog" aria-keyshortcuts="Control+k Meta+k" title="Search videos (Ctrl/⌘ + K)" className="grid h-[65px] w-[65px] shrink-0 place-items-center rounded-full border border-[var(--glass-line)] bg-[var(--glass)] text-[var(--accent-ink)] shadow-[0_8px_28px_-5px_rgba(30,21,60,.21),inset_0_1px_0_var(--sheen)] backdrop-blur-2xl transition hover:bg-[var(--soft)] active:scale-90 sm:h-[69px] sm:w-[69px]"><Icon name="search" size={24} /></button>
    </div>
    <input ref={input} type="file" accept="video/*,.mkv,.avi,.m4v,.mov" multiple hidden onChange={(event: ChangeEvent<HTMLInputElement>) => { if (event.target.files) void importVideos(event.target.files); event.target.value = '' }} />
    {dragging && <div className="pointer-events-none fixed inset-3 z-30 grid place-items-center rounded-[32px] border-2 border-dashed border-[var(--accent)] bg-[var(--glass)] backdrop-blur-lg"><div className="grid justify-items-center gap-3 text-xl font-extrabold"><Icon name="plus" size={36} /> Drop videos to import</div></div>}
    {status && <div role="status" className="fixed bottom-[104px] left-1/2 z-30 w-max max-w-[calc(100%-2rem)] -translate-x-1/2 animate-[popup_.3s_ease-out_both] rounded-full border border-[var(--glass-line)] bg-[var(--glass)] px-4 py-2.5 text-center text-sm font-bold shadow-lg backdrop-blur-xl">{status}</div>}
    {modal && <Popup key={`${modal.kind}${'clip' in modal ? modal.clip.id : ''}`} title={modal.kind === 'player' ? modal.clip.name : ({ search: 'Search videos', sort: 'Sort videos', options: 'Video options', details: 'Video details', rename: 'Rename video', remove: 'Remove video' } as const)[modal.kind]}
      onClose={close} position={modal.kind === 'sort' || modal.kind === 'options' ? anchor : undefined}
      className={modal.kind === 'sort' || modal.kind === 'options' ? 'w-[238px]' : modal.kind === 'player' ? 'w-[min(900px,calc(100%-24px))]' : 'w-[min(490px,calc(100%-24px))]'}>
      {modal.kind === 'search' && <>
        <PopupHeader title="Search videos" close={close} />
        <div className="px-5 pt-1 pb-5">
          <label className="relative block"><span className="pointer-events-none absolute top-3.5 left-3.5 text-[var(--muted)]"><Icon name="search" /></span><input type="search" autoFocus aria-label="Search by name or format" placeholder="Search by name or format" value={query} onChange={event => setQuery(event.target.value)} className={`${field} pl-11`} /></label>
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
        {([['Title', modal.clip.name], ['Source', modal.clip.file ? 'Imported file' : 'Bundled sample'], ['File name', modal.clip.file?.name ?? `${modal.clip.id}.mp4`], ['Format', modal.clip.format], ['Resolution', modal.clip.dimensions ?? 'Unknown'], ['Duration', modal.clip.duration ? time(modal.clip.duration) : 'Unknown'], ...(modal.clip.file ? [['Size', sizeLabel(modal.clip.file.size)]] : [])]).map(([label, value]) => <div key={label} className="flex justify-between gap-4 border-b border-[var(--line)] pb-2"><dt className="shrink-0 font-medium text-[var(--muted)]">{label}</dt><dd className="min-w-0 text-right font-extrabold wrap-break-word">{value}</dd></div>)}
      </dl></>}
      {modal.kind === 'rename' && <><PopupHeader title="Rename video" close={close} /><form className="grid gap-4 px-5 pt-2 pb-5" onSubmit={event => { event.preventDefault(); if (!newName.trim()) return; setNames(current => ({ ...current, [modal.clip.id]: newName.trim() })); close(); setStatus('Video renamed.') }}><input autoFocus aria-label="Video title" value={newName} maxLength={100} onChange={event => setNewName(event.target.value)} className={field} required /><div className="flex justify-end gap-2"><button type="button" className={secondary} onClick={close}>Cancel</button><button type="submit" className={primary}>Save name</button></div></form></>}
      {modal.kind === 'remove' && <><PopupHeader title="Remove from library?" close={close} /><div className="px-5 pt-2 pb-5"><p className="mb-5 text-sm leading-6 text-[var(--muted)]"><strong className="text-[var(--ink)]">{modal.clip.name}</strong> will be removed from Reel. Your original file won’t change.</p><div className="flex justify-end gap-2"><button className={secondary} onClick={close}>Cancel</button><button className={primary} onClick={() => void remove(modal.clip)}>Remove</button></div></div></>}
      {modal.kind === 'player' && <Player clip={modal.clip} start={playStart} rate={rate} autoplay={autoplay} close={close}
        onProgress={seconds => { const point = Math.floor(seconds); setProgress(current => current[modal.clip.id] === point ? current : { ...current, [modal.clip.id]: point }) }}
        onEnded={() => setProgress(current => ({ ...current, [modal.clip.id]: 0 }))} />}
    </Popup>}
  </div>
}
