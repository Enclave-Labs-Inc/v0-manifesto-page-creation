'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import EnclaveLogo from '@/components/site/enclave-logo'
import { cn } from '@/lib/utils'

const isActiveRoute = (href: string, pathname: string) =>
  href.startsWith('/') && pathname.startsWith(href)

const navLinks = [
  { href: '/ontos', label: 'Ontos' },
  { href: '/manifesto', label: 'Manifesto' },
  { href: '/releases', label: 'Releases' },
  { href: '/demo', label: 'Demo' },
  { href: 'mailto:contact@getenclave.ai', label: 'Contact' },
]

interface NavigationProps {
  theme?: 'light' | 'dark'
  /** Match the home page's 1240px content frame instead of the wide shell. */
  contained?: boolean
  /** Homepage only: light-on-dark over the dark hero, then the light scrolled bar. */
  overlay?: 'hero'
}

export default function Navigation({ theme = 'light', contained = false, overlay }: NavigationProps) {
  const pathname = usePathname()
  const [hasScrolled, setHasScrolled] = useState(false)
  const [overHero, setOverHero] = useState(overlay === 'hero')
  const [menuOpen, setMenuOpen] = useState(false)
  const isDark = theme === 'dark' || (overlay === 'hero' && overHero)

  useEffect(() => {
    const updateScrolled = () => {
      const y = window.scrollY
      setHasScrolled(y > 12)
      if (overlay === 'hero') {
        const hero = document.getElementById('hero')
        const heroBottom = hero ? hero.getBoundingClientRect().bottom : 0
        setOverHero(heroBottom > 72)
      }
    }
    updateScrolled()
    window.addEventListener('scroll', updateScrolled, { passive: true })
    window.addEventListener('resize', updateScrolled)
    return () => {
      window.removeEventListener('scroll', updateScrolled)
      window.removeEventListener('resize', updateScrolled)
    }
  }, [overlay, pathname])

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  // Lock body scroll when the mobile drawer is open
  useEffect(() => {
    if (menuOpen) {
      const prev = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      return () => {
        document.body.style.overflow = prev
      }
    }
  }, [menuOpen])

  return (
    <nav
      className={cn(
        'top-0 z-50 transition-[background-color,backdrop-filter,border-color] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]',
        isDark && 'on-dark',
        isDark
          ? hasScrolled || menuOpen
            ? 'fixed inset-x-0 border-b border-white/[0.08] bg-[#0A0A0A]/90 backdrop-blur-xl'
            : 'fixed inset-x-0 border-b border-transparent bg-transparent'
          : hasScrolled || menuOpen
            ? 'fixed inset-x-0 border-b border-[#E5E5E5] bg-[#FAFAFA]/85 backdrop-blur-xl'
            : 'fixed inset-x-0 border-b border-transparent bg-transparent'
      )}
    >
      <div
        className={cn(
          'mx-auto flex h-[64px] items-center px-5 sm:h-[68px] sm:px-10',
          contained ? 'max-w-[1240px]' : 'max-w-[1440px] lg:px-14'
        )}
      >
        <Link
          href="/"
          className="flex-shrink-0 transition-transform duration-150 ease-out active:scale-[0.97]"
        >
          <EnclaveLogo theme={isDark ? 'dark' : 'light'} />
        </Link>

        <div className="ml-auto hidden items-center gap-9 md:flex">
          {navLinks.map((link) => {
            const isActive = isActiveRoute(link.href, pathname)

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'relative inline-block text-[11px] font-medium uppercase tracking-[0.18em] transition-[color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]',
                  isDark
                    ? 'text-[#D4D4D4] [@media(hover:hover)]:hover:text-white'
                    : 'text-[#525252] [@media(hover:hover)]:hover:text-[#0A0A0A]',
                  isActive && (isDark ? 'text-[#EDEDED]' : 'text-[#050608]'),
                )}
              >
                {link.label}
                {/* You are here: the one red mark in the bar. */}
                {isActive && (
                  <span
                    aria-hidden
                    className="absolute -bottom-[9px] left-1/2 h-[4px] w-[4px] -translate-x-1/2 rounded-full bg-signal"
                  />
                )}
              </Link>
            )
          })}
        </div>

        <a
          href="https://cal.com/shashank-bhardwaj-fwmii1/30min"
          className={cn(
            'ml-auto hidden h-[36px] items-center gap-2 rounded-[4px] border px-4 text-[11px] font-medium uppercase tracking-[0.18em] transition-[background-color,color,border-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] sm:inline-flex md:ml-6',
            isDark
              ? 'border-white/20 text-[#EDEDED] [@media(hover:hover)]:hover:bg-[#EDEDED] [@media(hover:hover)]:hover:text-[#0A0A0A]'
              : 'border-[#0A0A0A] text-[#0A0A0A] [@media(hover:hover)]:hover:bg-[#0A0A0A] [@media(hover:hover)]:hover:text-[oklch(0.985_0_0)]'
          )}
        >
          Talk to us
          <ArrowUpRight className="h-3 w-3" strokeWidth={2} />
        </a>

        <button
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
          className={cn(
            'ml-auto inline-flex h-10 w-10 items-center justify-center rounded-[4px] border transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] md:hidden',
            isDark
              ? 'border-white/20 text-[#EDEDED]'
              : 'border-[#1B1D21] text-[#050608]'
          )}
        >
          {menuOpen ? <X className="h-4 w-4" strokeWidth={2} /> : <Menu className="h-4 w-4" strokeWidth={2} />}
        </button>
      </div>

      {menuOpen && (
        <div
          className={cn(
            'fixed inset-x-0 top-[64px] z-40 flex flex-col gap-6 border-t px-5 pt-8 pb-10 backdrop-blur-xl md:hidden',
            isDark
              ? 'border-white/[0.08] bg-[#0A0A0A]/95 [&_a]:text-[#EDEDED]'
              : 'border-[oklch(0.9_0_0/0.6)] bg-[oklch(0.985_0_0/0.98)]'
          )}
        >
          {navLinks.map((link) => {
            const isActive = isActiveRoute(link.href, pathname)
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                className="inline-flex w-fit items-center gap-3 text-[13px] font-medium uppercase tracking-[0.18em] text-[#050608] transition-transform duration-150 ease-out active:scale-[0.97]"
              >
                {link.label}
                {isActive && <span aria-hidden className="h-[4px] w-[4px] rounded-full bg-signal" />}
              </Link>
            )
          })}
          <a
            href="https://cal.com/shashank-bhardwaj-fwmii1/30min"
            className={cn(
              'mt-2 inline-flex h-[44px] w-full items-center justify-center gap-2 rounded-[4px] px-4 text-[11px] font-medium uppercase tracking-[0.18em] transition-transform duration-150 ease-out active:scale-[0.97]',
              isDark ? 'bg-[#EDEDED] !text-[#0A0A0A]' : 'bg-[#050608] text-[oklch(0.985_0_0)]'
            )}
          >
            Talk to us
            <ArrowUpRight className="h-3 w-3" strokeWidth={2} />
          </a>
        </div>
      )}
    </nav>
  )
}
