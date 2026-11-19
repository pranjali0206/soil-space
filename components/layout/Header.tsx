'use client'

import { useCallback, useEffect, useId, useRef, useState } from 'react'
import Link from 'next/link'
import { ChevronDown, Menu, Search, X } from 'lucide-react'
import { headerCities, headerMenus, mainHeader } from '@/data/nav'
import { cn } from '@/lib/utils'
import MegaMenu from './MegaMenu'
import { useScrollState } from './useScrollState'

function LeafMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" className={className} aria-hidden="true" fill="none">
      {/* Brief §7.0 — on the first visit per session the seedling draws itself
          here (stem, then leaf outline, then fill; ≤900ms). Pure CSS keyed off
          html[data-intro], set by an inline script before first paint, so the
          hero is never covered and nothing waits on hydration. */}
      <path
        className="es-logo-leaf"
        pathLength={1}
        d="M14 25C14 25 5 18.5 5 11.5C5 6.5 9 3 14 3C14 3 12 8.5 14 14C16 8.5 14 3 14 3C19 3 23 6.5 23 11.5C23 18.5 14 25 14 25Z"
        fill="currentColor"
        fillOpacity="0.9"
        stroke="currentColor"
        strokeWidth="0"
        strokeLinejoin="round"
      />
      <path
        className="es-logo-stem"
        pathLength={1}
        d="M14 25V14"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.6"
      />
    </svg>
  )
}

/** Native select styled as a chip. Zero JS, fully keyboard- and screen-reader-native. */
function CitySelect({ form, tone, className }: { form?: string; tone: 'light' | 'dark'; className?: string }) {
  const id = useId()
  return (
    <div className={cn('relative', className)}>
      <label htmlFor={id} className="sr-only">
        {mainHeader.cityLabel}
      </label>
      <select
        id={id}
        name="city"
        form={form}
        defaultValue={headerCities[0]}
        className={cn(
          'h-10 cursor-pointer appearance-none rounded-full border bg-transparent py-0 pr-8 pl-4 text-sm font-semibold transition-colors duration-300',
          tone === 'dark'
            ? 'border-white/35 text-white hover:border-white/70 [&>option]:text-ink'
            : 'border-input-border text-ink hover:border-soil'
        )}
      >
        {headerCities.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute top-1/2 right-3 h-3.5 w-3.5 -translate-y-1/2 opacity-80"
        aria-hidden="true"
      />
    </div>
  )
}

interface HeaderProps {
  /** 'transparent' = over the dark hero at the top (home); 'solid' = always solid (inner pages) */
  variant?: 'transparent' | 'solid'
}

/**
 * Brief §7.1. Transparent with white text over the hero, then a 64px frosted
 * glass bar with ink text. Hides on scroll down, returns on scroll up.
 *   ≥1400px   six menus, city + search field, Login, primary CTA
 *             (brief says 1280; the six menus + field need ~1300px of row, so
 *             the field collapses to an icon up to 1399px instead)
 *   1024–1399 search becomes an icon, city becomes a chip
 *   <1024px   everything moves into a full-screen menu
 * No framer-motion: every transition here is CSS.
 */
export default function Header({ variant = 'transparent' }: HeaderProps) {
  const { scrolled, hidden } = useScrollState()
  const [openId, setOpenId] = useState<string | null>(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const headerRef = useRef<HTMLElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([])
  const dialogRef = useRef<HTMLDialogElement>(null)
  const openTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const uid = useId()
  const searchFormId = `${uid}-search`
  const solid = variant === 'solid' || scrolled || openId !== null || searchOpen
  const tone = solid ? 'light' : 'dark'
  const openMenu = headerMenus.find((m) => m.id === openId) ?? null

  const clearTimers = () => {
    if (openTimer.current) clearTimeout(openTimer.current)
    if (closeTimer.current) clearTimeout(closeTimer.current)
  }

  const close = useCallback(() => {
    if (openTimer.current) clearTimeout(openTimer.current)
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setOpenId(null)
  }, [])

  /* Click outside / Escape anywhere closes the panel or the search */
  useEffect(() => {
    if (!openId && !searchOpen) return
    const onPointer = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) {
        close()
        setSearchOpen(false)
      }
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (openId) {
        const i = headerMenus.findIndex((m) => m.id === openId)
        close()
        triggerRefs.current[i]?.focus()
      }
      setSearchOpen(false)
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [openId, searchOpen, close])

  /* Close any open panel when the bar hides on scroll — adjusted during render */
  const [prevHidden, setPrevHidden] = useState(hidden)
  if (prevHidden !== hidden) {
    setPrevHidden(hidden)
    if (hidden && openId) setOpenId(null)
  }

  /* Hover intent: 80ms to open, 160ms grace to close */
  const hoverOpen = (id: string) => {
    clearTimers()
    openTimer.current = setTimeout(() => setOpenId(id), openId ? 0 : 80)
  }
  const hoverClose = () => {
    clearTimers()
    closeTimer.current = setTimeout(() => setOpenId(null), 160)
  }

  const focusFirstLink = () =>
    requestAnimationFrame(() => panelRef.current?.querySelector<HTMLElement>('[data-mega-link]')?.focus())

  /* Brief §7.1 — menus work by keyboard: ←/→ between menus, ↓ into a menu, Esc out */
  const onTriggerKey = (e: React.KeyboardEvent<HTMLButtonElement>, i: number) => {
    const n = headerMenus.length
    const move = (to: number) => {
      const j = (to + n) % n
      triggerRefs.current[j]?.focus()
      if (openId) setOpenId(headerMenus[j].id)
    }
    switch (e.key) {
      case 'ArrowRight':
        e.preventDefault()
        move(i + 1)
        break
      case 'ArrowLeft':
        e.preventDefault()
        move(i - 1)
        break
      case 'Home':
        e.preventDefault()
        move(0)
        break
      case 'End':
        e.preventDefault()
        move(n - 1)
        break
      case 'ArrowDown':
        e.preventDefault()
        setOpenId(headerMenus[i].id)
        focusFirstLink()
        break
    }
  }

  const onPanelKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const links = Array.from(panelRef.current?.querySelectorAll<HTMLElement>('[data-mega-link]') ?? [])
    const at = links.indexOf(document.activeElement as HTMLElement)
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      links[(at + 1) % links.length]?.focus()
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (at <= 0) triggerRefs.current[headerMenus.findIndex((m) => m.id === openId)]?.focus()
      else links[at - 1]?.focus()
    }
  }

  /* Close the panel when focus leaves the header entirely (e.g. Tab past the end) */
  const onHeaderBlur = (e: React.FocusEvent) => {
    if (!headerRef.current?.contains(e.relatedTarget as Node)) {
      setOpenId(null)
      setSearchOpen(false)
    }
  }

  /* Full-screen menu: a native <dialog> gives focus trapping, Esc and an inert page */
  const openMobile = () => {
    dialogRef.current?.showModal()
    document.documentElement.style.overflow = 'hidden'
    setMobileOpen(true)
  }
  const closeMobile = () => dialogRef.current?.close()
  useEffect(() => {
    const d = dialogRef.current
    if (!d) return
    const onClose = () => {
      document.documentElement.style.overflow = ''
      setMobileOpen(false)
    }
    d.addEventListener('close', onClose)
    return () => d.removeEventListener('close', onClose)
  }, [])

  // A render helper, not a component: a component defined inside Header would
  // remount on every scroll-driven re-render and drop the visitor's typing.
  const searchField = (autoFocus = false) => (
    <div
      className={cn(
        'flex h-10 items-center gap-2 rounded-full border px-4 transition-colors duration-300',
        tone === 'dark' ? 'border-white/35 bg-white/10' : 'border-input-border bg-white'
      )}
    >
      <Search className="h-4 w-4 shrink-0 opacity-75" aria-hidden="true" />
      <input
        name="q"
        type="search"
        form={searchFormId}
        autoFocus={autoFocus}
        aria-label={mainHeader.searchLabel}
        placeholder={mainHeader.searchPlaceholder}
        className={cn(
          'h-full w-full min-w-0 bg-transparent text-sm outline-none',
          tone === 'dark' ? 'text-white placeholder:text-white/80' : 'text-ink placeholder:text-ink-muted'
        )}
      />
    </div>
  )

  return (
    <>
      <header
        ref={headerRef}
        onBlur={onHeaderBlur}
        className={cn(
          'fixed inset-x-0 top-0 z-[60] transition-transform duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
          hidden && !openId && !searchOpen && !mobileOpen ? '-translate-y-full' : 'translate-y-0'
        )}
      >
        {/* The search inputs join this form through form= */}
        <form id={searchFormId} action={mainHeader.searchAction} role="search" className="hidden" />

        <div
          className={cn(
            'relative transition-[background-color,box-shadow,color] duration-300',
            solid ? 'es-glass border-b border-hairline text-ink' : 'text-white'
          )}
        >
          {/* Soft top shade so white text reads over any hero frame */}
          {!solid && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-32 bg-gradient-to-b from-espresso/55 to-transparent"
            />
          )}

          <div
            className={cn(
              'mx-auto flex max-w-[1320px] items-center gap-3 px-4 transition-[height] duration-300 md:px-8 lg:gap-2 xl:gap-4',
              solid ? 'h-16' : 'h-[72px]'
            )}
          >
            <Link href="/" className="flex shrink-0 items-center gap-2" aria-label={mainHeader.homeLabel}>
              <LeafMark className={cn('h-7 w-7', solid ? 'text-leaf-deep' : 'text-white')} />
              <span className="font-heading text-xl font-bold tracking-tight lg:text-[19px] xl:text-[21px]">{mainHeader.brand}</span>
            </Link>

            {/* Six menus — 1024px and up */}
            <nav aria-label="Main" className="hidden flex-1 justify-center lg:flex">
              <ul className="flex items-center">
                {headerMenus.map((m, i) => {
                  const isOpen = openId === m.id
                  return (
                    <li key={m.id} onMouseEnter={() => hoverOpen(m.id)} onMouseLeave={hoverClose}>
                      <button
                        ref={(el) => {
                          triggerRefs.current[i] = el
                        }}
                        id={`${uid}-trigger-${m.id}`}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`${uid}-panel-${m.id}`}
                        onClick={() => (isOpen ? close() : setOpenId(m.id))}
                        onKeyDown={(e) => onTriggerKey(e, i)}
                        className={cn(
                          'relative flex h-11 items-center gap-1 rounded-full px-1.5 text-[13px] font-semibold whitespace-nowrap transition-colors duration-300 xl:px-2 xl:text-[14px]',
                          tone === 'dark' ? 'hover:bg-white/10' : 'hover:bg-bg-warm',
                          isOpen && (tone === 'dark' ? 'bg-white/10' : 'bg-bg-warm text-terracotta-text')
                        )}
                      >
                        {m.label}
                        <ChevronDown
                          className={cn('hidden h-3.5 w-3.5 opacity-70 transition-transform duration-300 xl:block', isOpen && 'rotate-180')}
                          aria-hidden="true"
                        />
                      </button>
                    </li>
                  )
                })}
              </ul>
            </nav>

            <div className="flex-1 lg:hidden" />

            {/* Right cluster — 1024px and up */}
            <div className="hidden shrink-0 items-center gap-1.5 lg:flex xl:gap-2">
              <CitySelect form={searchFormId} tone={tone} />
              <div className="hidden w-[200px] min-[1400px]:block 2xl:w-[240px]">{searchField()}</div>
              <button
                type="button"
                onClick={() => {
                  close()
                  setSearchOpen((v) => !v)
                }}
                aria-expanded={searchOpen}
                aria-controls={`${uid}-search-panel`}
                className={cn(
                  'flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-300 min-[1400px]:hidden',
                  tone === 'dark' ? 'border-white/35 hover:bg-white/10' : 'border-input-border hover:bg-bg-warm'
                )}
              >
                <Search className="h-4 w-4" aria-hidden="true" />
                <span className="sr-only">{mainHeader.searchLabel}</span>
              </button>
              <Link
                href={mainHeader.login.href}
                className={cn(
                  'flex h-10 items-center rounded-full px-2 text-sm font-semibold transition-colors duration-300 xl:px-3',
                  tone === 'dark' ? 'hover:bg-white/10' : 'hover:bg-bg-warm'
                )}
              >
                {mainHeader.login.label}
              </Link>
              <Link
                href={mainHeader.primaryCta.href}
                data-magnetic
                className="es-liquid-edge relative inline-flex h-10 items-center rounded-full bg-terracotta px-5 text-sm font-semibold whitespace-nowrap text-white shadow-soft transition-colors duration-300 hover:bg-terracotta-hover"
              >
                {mainHeader.primaryCta.label}
              </Link>
            </div>

            {/* Below 1024px */}
            <button
              type="button"
              onClick={openMobile}
              aria-haspopup="dialog"
              aria-expanded={mobileOpen}
              className={cn(
                'flex h-11 w-11 items-center justify-center rounded-full transition-colors lg:hidden',
                tone === 'dark' ? 'hover:bg-white/10' : 'hover:bg-bg-warm'
              )}
            >
              <Menu className="h-6 w-6" aria-hidden="true" />
              <span className="sr-only">{mainHeader.openMenu}</span>
            </button>
          </div>
        </div>

        {/* 1024–1279px: search drops down from the icon */}
        {searchOpen && (
          <div id={`${uid}-search-panel`} className="es-mega-in absolute inset-x-0 top-full pt-3 min-[1400px]:hidden">
            <div className="mx-auto max-w-[1320px] px-4 md:px-8">
              <div className="ml-auto max-w-md rounded-[24px] border border-hairline bg-white p-3 text-ink shadow-lifted">
                {searchField(true)}
              </div>
            </div>
          </div>
        )}

        {openMenu && (
          <div onMouseEnter={clearTimers} onMouseLeave={hoverClose}>
            <MegaMenu
              ref={panelRef}
              menu={openMenu}
              id={`${uid}-panel-${openMenu.id}`}
              labelledBy={`${uid}-trigger-${openMenu.id}`}
              onNavigate={close}
              onKeyDown={onPanelKey}
            />
          </div>
        )}
      </header>

      {/* Full-screen menu, below 1024px */}
      <dialog
        ref={dialogRef}
        aria-label={mainHeader.menuTitle}
        data-lenis-prevent
        className="es-sheet m-0 h-dvh max-h-none w-full max-w-none bg-white p-0 text-ink backdrop:bg-espresso/40 lg:hidden"
      >
        <div className="flex h-full flex-col">
          <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-hairline px-4">
            <Link href="/" onClick={closeMobile} className="flex items-center gap-2" aria-label={mainHeader.homeLabel}>
              <LeafMark className="h-7 w-7 text-leaf-deep" />
              <span className="font-heading text-xl font-bold tracking-tight">{mainHeader.brand}</span>
            </Link>
            <button
              type="button"
              onClick={closeMobile}
              className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-bg-warm"
            >
              <X className="h-6 w-6" aria-hidden="true" />
              <span className="sr-only">{mainHeader.closeMenu}</span>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-4 pt-4 pb-8">
            <form action={mainHeader.searchAction} role="search" className="flex gap-2">
              <CitySelect tone="light" className="shrink-0" />
              <label className="flex h-10 min-w-0 flex-1 items-center gap-2 rounded-full border border-input-border px-4">
                <Search className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
                <span className="sr-only">{mainHeader.searchLabel}</span>
                <input
                  name="q"
                  type="search"
                  placeholder={mainHeader.searchPlaceholder}
                  className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-ink-muted"
                />
              </label>
            </form>

            <ul className="mt-4">
              {headerMenus.map((m) => (
                <li key={m.id} className="border-b border-hairline">
                  {/* Native disclosure: works before hydration; name= keeps one open at a time */}
                  <details name={`${uid}-mobile-nav`} className="group">
                    <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between text-[17px] font-semibold [&::-webkit-details-marker]:hidden">
                      {m.label}
                      <ChevronDown
                        className="h-5 w-5 text-ink-muted transition-transform duration-300 group-open:rotate-180"
                        aria-hidden="true"
                      />
                    </summary>
                    <ul className="pb-3">
                      {m.columns
                        .flatMap((c) => c.links)
                        .map((l) => (
                          <li key={l.label}>
                            <Link
                              href={l.href}
                              onClick={closeMobile}
                              className="block rounded-xl px-3 py-2.5 text-[15px] text-ink-muted transition-colors hover:bg-bg-warm hover:text-ink"
                            >
                              {l.label}
                            </Link>
                          </li>
                        ))}
                    </ul>
                  </details>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-col gap-3">
              <Link
                href={mainHeader.primaryCta.href}
                onClick={closeMobile}
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-terracotta px-6 font-semibold text-white transition-colors hover:bg-terracotta-hover"
              >
                {mainHeader.primaryCta.label}
              </Link>
              <Link
                href={mainHeader.login.href}
                onClick={closeMobile}
                className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-soil px-6 font-semibold text-soil"
              >
                {mainHeader.login.label}
              </Link>
            </div>
          </div>
        </div>
      </dialog>
    </>
  )
}
