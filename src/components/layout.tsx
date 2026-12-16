import type { LucideIcon } from 'lucide-react'
import { BookA, BookOpen, CalendarCheck, ChevronDown, Compass, GraduationCap, Home, Info, LogOut, MapPin, Menu, HelpCircle, MessageSquareText, Feather, PenLine, Target, TrendingUp, Printer, Rocket, Search, SpellCheck, ShieldCheck, Timer, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useStore } from '@/lib/store'
import { cn } from '@/lib/utils'
import { DictionaryDialog } from './dictionary'
import { TopicSearch } from './topic-search'
import { Button } from './ui/button'

interface Item { to: string; label: string; icon: LucideIcon; end?: boolean }
type Entry = Item | { group: string; icon: LucideIcon; items: Item[] }

const NAV: Entry[] = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { group: 'Explore 11+', icon: Compass, items: [
    { to: '/guide', label: 'How to use', icon: HelpCircle },
    { to: '/about', label: 'About 11+', icon: Info },
    { to: '/counties', label: 'Counties', icon: MapPin },
    { to: '/schools', label: 'Schools', icon: GraduationCap },
  ] },
  { group: 'Study', icon: Rocket, items: [
    { to: '/plan', label: 'Mission plan', icon: CalendarCheck },
    { to: '/learn', label: 'Learn', icon: BookOpen },
    { to: '/practice', label: 'Practise', icon: PenLine },
    { to: '/spellings', label: 'Spellings', icon: SpellCheck },
    { to: '/vocabulary', label: 'Vocabulary', icon: MessageSquareText },
    { to: '/writing', label: 'Creative writing', icon: Feather },
    { to: '/mistakes', label: 'My mistakes', icon: Target },
    { to: '/progress', label: 'My progress', icon: TrendingUp },
    { to: '/worksheets', label: 'Worksheets', icon: Printer },
  ] },
  { to: '/exams', label: 'Exams', icon: Timer },
  { to: '/parent', label: 'Parents', icon: ShieldCheck },
]

const linkCls = ({ isActive }: { isActive: boolean }) => cn('flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-bold hover:bg-muted', isActive && 'bg-muted text-foreground')

function Dropdown({ group, icon: I, items }: { group: string; icon: LucideIcon; items: Item[] }) {
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const { pathname } = useLocation()
  const active = items.some((i) => pathname.startsWith(i.to))
  useEffect(() => {
    if (!open) return
    const out = (e: MouseEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false) }
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('mousedown', out); document.addEventListener('keydown', esc)
    return () => { document.removeEventListener('mousedown', out); document.removeEventListener('keydown', esc) }
  }, [open])
  return (
    <div ref={box} className="relative">
      <button type="button" aria-expanded={open} aria-haspopup="menu" onClick={() => setOpen((v) => !v)}
        className={cn('flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-bold hover:bg-muted', (open || active) && 'bg-muted text-foreground')}>
        <I className="h-4 w-4" />{group}<ChevronDown className={cn('h-3.5 w-3.5 transition', open && 'rotate-180')} />
      </button>
      {open && (
        <div role="menu" className="absolute left-0 top-full z-30 mt-1 min-w-48 rounded-xl border-2 border-border bg-card p-1.5 shadow-xl">
          {items.map(({ to, label, icon: J }) => (
            <NavLink key={to} to={to} role="menuitem" onClick={() => setOpen(false)} className={({ isActive }) => cn('flex items-center gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-bold hover:bg-muted', isActive && 'bg-muted text-primary')}>
              <J className="h-4 w-4" />{label}
            </NavLink>
          ))}
        </div>
      )}
    </div>
  )
}

export function Layout({ children }: { children: ReactNode }) {
  const { me, logout } = useStore()
  const nav = useNavigate()
  const [menu, setMenu] = useState(false)
  const [panel, setPanel] = useState<'search' | 'dict' | null>(null)
  return (
    <div className="min-h-screen">
      <header className="no-print sticky top-0 z-20 border-b-2 border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-2">
          <Link to="/" aria-label="Brainy 11+ home" onClick={() => setMenu(false)} className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg text-xl font-black text-primary">
            <span className="text-2xl">🛰️</span><span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Brainy 11+</span>
          </Link>
          <nav aria-label="Main" className="ml-4 hidden items-center gap-1 lg:flex">
            {NAV.map((e) => 'group' in e
              ? <Dropdown key={e.group} group={e.group} icon={e.icon} items={e.items} />
              : <NavLink key={e.to} to={e.to} end={e.end} className={linkCls}><e.icon className="h-4 w-4" />{e.label}</NavLink>)}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <Button variant="ghost" size="icon" aria-label="Search topics" title="Search topics" onClick={() => setPanel('search')}><Search className="h-5 w-5" /></Button>
            <Button variant="ghost" size="icon" aria-label="Dictionary" title="Dictionary" onClick={() => setPanel('dict')}><BookA className="h-5 w-5" /></Button>
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-2xl">{me?.avatar}</span>
            <span className="hidden font-bold sm:block">{me?.name}</span>
            <Button variant="ghost" size="icon" aria-label="Log out" onClick={() => { logout(); nav('/login') }}><LogOut className="h-5 w-5" /></Button>
            <Button variant="ghost" size="icon" className="lg:hidden" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} onClick={() => setMenu((v) => !v)}>{menu ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}</Button>
          </div>
        </div>
        {menu && (
          <nav aria-label="Mobile" className="max-h-[75vh] space-y-4 overflow-y-auto border-t border-border px-4 py-4 lg:hidden">
            {NAV.map((e) => 'group' in e ? (
              <div key={e.group}>
                <div className="mb-1.5 flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-muted-foreground"><e.icon className="h-3.5 w-3.5" />{e.group}</div>
                <div className="grid grid-cols-2 gap-2">
                  {e.items.map(({ to, label, icon: I }) => (
                    <NavLink key={to} to={to} onClick={() => setMenu(false)} className={({ isActive }) => cn('flex min-h-11 items-center gap-2 rounded-xl px-3 py-2 text-sm font-bold', isActive ? 'bg-primary text-primary-foreground' : 'bg-muted')}><I className="h-4 w-4 shrink-0" />{label}</NavLink>
                  ))}
                </div>
              </div>
            ) : (
              <NavLink key={e.to} to={e.to} end={e.end} onClick={() => setMenu(false)} className={({ isActive }) => cn('flex min-h-11 items-center gap-2 rounded-xl px-3 py-2 text-sm font-bold', isActive ? 'bg-primary text-primary-foreground' : 'bg-muted')}><e.icon className="h-4 w-4" />{e.label}</NavLink>
            ))}
          </nav>
        )}
      </header>
      {panel === 'search' && <TopicSearch onClose={() => setPanel(null)} />}
      {panel === 'dict' && <DictionaryDialog onClose={() => setPanel(null)} />}
      <main className="mx-auto max-w-6xl px-4 py-6">{children}</main>
    </div>
  )
}

export function PageTitle({ title, sub, emoji }: { title: string; sub?: string; emoji?: string }) {
  return (
    <div className="mb-6">
      <h1 className="text-3xl font-black">{emoji && <span className="mr-2">{emoji}</span>}{title}</h1>
      {sub && <p className="mt-1 text-lg text-muted-foreground">{sub}</p>}
    </div>
  )
}
