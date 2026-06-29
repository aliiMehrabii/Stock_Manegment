'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { SearchIcon, XIcon, TrendingUpIcon, Loader2Icon, UserIcon, LogOutIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { searchStocks } from '@/server/actions/finnhub.actions'
import { signOut } from '@/lib/auth-client'
import type { SearchResult } from '@/lib/types'

interface NavbarProps {
  user: { name: string; email: string; image?: string | null }
}

function getInitials(name: string) {
  return name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
}

export function Navbar({ user }: NavbarProps) {
  const pathname = usePathname()
  const router = useRouter()
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const runSearch = useCallback(async (q: string) => {
    setIsSearching(true)
    try {
      const res = await searchStocks(q)
      setResults(res)
    } catch {
      setResults([])
    } finally {
      setIsSearching(false)
    }
  }, [])

  useEffect(() => {
    if (!searchOpen) return
    setTimeout(() => inputRef.current?.focus(), 50)
    runSearch('')
  }, [searchOpen, runSearch])

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => runSearch(query), 400)
    return () => { if (debounceRef.current) clearTimeout(debounceRef.current) }
  }, [query, runSearch])

  function closeSearch() {
    setSearchOpen(false)
    setQuery('')
    setResults([])
  }

  function handleResultClick(symbol: string) {
    closeSearch()
    router.push(`/stock/${symbol.toUpperCase()}`)
  }

  async function handleSignOut() {
    await signOut({ fetchOptions: { onSuccess: () => router.push('/sign-in') } })
  }

  const navLinks = [
    { label: 'داشبورد', href: '/dashboard' },
    { label: 'علاقه‌مندی‌ها', href: '/favourites' },
  ]

  return (
    <>
      <header
        className="shrink-0 flex items-center justify-between px-6 shadow-md z-40"
        style={{ height: 80, backgroundColor: '#F0F0EB', borderBottom: '1px solid rgba(0,0,0,0.06)' }}
      >
        <Link href="/dashboard" className="cursor-pointer transition-transform duration-300 hover:scale-105">
          <Image src="/assets/logo.svg" alt="بورسیار" width={60} height={40} />
        </Link>

        <nav className="flex items-center gap-1">
          {navLinks.map((link) => (
            <Button
              key={link.href}
              asChild
              variant={pathname === link.href ? 'secondary' : 'ghost'}
              className="text-[15px] cursor-pointer transition-transform duration-300 hover:scale-105"
            >
              <Link href={link.href}>{link.label}</Link>
            </Button>
          ))}
          <Button
            variant="ghost"
            className="text-[15px] cursor-pointer transition-transform duration-300 hover:scale-105"
            onClick={() => setSearchOpen(true)}
          >
            جستجو
          </Button>
        </nav>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="cursor-pointer transition-transform duration-300 hover:scale-105 rounded-full p-0 size-9">
              <Avatar className="size-9">
                {user.image && <AvatarImage src={user.image} alt={user.name} />}
                <AvatarFallback className="bg-zinc-800 text-white text-sm font-medium">
                  {getInitials(user.name)}
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
              <div className="flex items-center gap-2">
                <UserIcon className="size-4 text-zinc-500" />
                <div>
                  <p className="font-medium text-sm">{user.name}</p>
                  <p className="text-xs text-muted-foreground font-normal">{user.email}</p>
                </div>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              className="text-destructive focus:text-destructive cursor-pointer"
              onClick={handleSignOut}
            >
              <LogOutIcon className="size-4" />
              خروج
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </header>

      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/30 flex justify-center pt-[20vh]"
          onClick={closeSearch}
        >
          <div
            className="w-full max-w-xl mx-4 bg-white rounded-2xl shadow-xl overflow-hidden h-fit"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
              {isSearching
                ? <Loader2Icon className="size-5 text-muted-foreground shrink-0 animate-spin" />
                : <SearchIcon className="size-5 text-muted-foreground shrink-0" />
              }
              <Input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="جستجوی سهام بر اساس نماد یا نام شرکت..."
                className="border-0 shadow-none focus-visible:ring-0 p-0 text-base"
              />
              <Button variant="ghost" size="icon" onClick={closeSearch} className="cursor-pointer text-muted-foreground hover:text-foreground size-7 shrink-0">
                <XIcon className="size-4" />
              </Button>
            </div>

            <div className="max-h-80 overflow-y-auto">
              {results.length === 0 && !isSearching && (
                <p className="text-sm text-muted-foreground text-center py-8">
                  {query ? 'نتیجه‌ای یافت نشد.' : 'برای جستجوی سهام تایپ کنید.'}
                </p>
              )}
              {results.map((r) => (
                <Button
                  key={r.symbol}
                  variant="ghost"
                  className="w-full flex items-center gap-3 px-4 py-3 h-auto justify-start cursor-pointer rounded-none"
                  onClick={() => handleResultClick(r.symbol)}
                >
                  <TrendingUpIcon className="size-4 text-muted-foreground shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm">{r.symbol}</p>
                    <p className="text-xs text-muted-foreground truncate">{r.companyName}</p>
                  </div>
                  <Badge variant="secondary" className="text-xs shrink-0">{r.exchange}</Badge>
                </Button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  )
}