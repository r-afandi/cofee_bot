'use client'

import { Coffee, ShoppingCart, Search, User } from 'lucide-react'
import { Button } from '@/components/ui/button'

const navLinks = [
  { label: 'Beranda', href: '#' },
  { label: 'Biji Kopi', href: '#' },
  { label: 'Alat Seduh', href: '#' },
  { label: 'Jurnal Kopi', href: '#' },
]

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 font-extrabold text-xl text-primary">
            <Coffee className="w-6 h-6 text-accent" />
            <span>KopiBot</span>
          </a>

          {/* Nav Links - hidden on mobile */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-4 py-2 text-sm font-medium text-foreground/70 hover:text-primary hover:bg-secondary rounded-lg transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Icons */}
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" aria-label="Cari produk" className="text-foreground/70 hover:text-primary">
              <Search className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" aria-label="Keranjang belanja" className="relative text-foreground/70 hover:text-primary">
              <ShoppingCart className="w-5 h-5" />
              <span
                className="absolute top-1.5 right-1.5 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center leading-none"
                aria-label="2 item di keranjang"
              >
                2
              </span>
            </Button>
            <Button variant="ghost" size="icon" aria-label="Profil pengguna" className="text-foreground/70 hover:text-primary">
              <User className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
