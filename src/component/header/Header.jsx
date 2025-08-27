"use client"

import React, { useState } from 'react'
import Link from 'next/link'
import { Play, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const Header = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="text-2xl font-bold font-mono text-primary snake-glow">snkae.pro</div>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link href="/" className="text-primary font-semibold">Home</Link>
            <Link href="/play" className="text-foreground hover:text-primary transition-colors">Play</Link>
            <Link href="/tutorials" className="text-foreground hover:text-primary transition-colors">Tutorials</Link>
            <Link href="/leaderboard" className="text-foreground hover:text-primary transition-colors">Leaderboard</Link>
            <Link href="/about" className="text-foreground hover:text-primary transition-colors">About</Link>
            <Link href="/games" className="text-foreground hover:text-primary transition-colors">Games</Link>
          </nav>

          {/* Play Button (desktop only) */}
          <div className="hidden md:flex items-center gap-4">
            <Link href="/play">
              <Button className="bg-primary hover:bg-primary/90">
                <Play className="mr-2 h-4 w-4" />
                Play Now
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-md text-foreground hover:text-primary transition"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {isOpen && (
          <div className="md:hidden bg-background border-t border-border/40">
            <nav className="flex flex-col space-y-4 px-6 py-4">
              <Link href="/" onClick={() => setIsOpen(false)} className="text-primary font-semibold">Home</Link>
              <Link href="/play" onClick={() => setIsOpen(false)} className="hover:text-primary transition-colors">Play</Link>
              <Link href="/tutorials" onClick={() => setIsOpen(false)} className="hover:text-primary transition-colors">Tutorials</Link>
              <Link href="/leaderboard" onClick={() => setIsOpen(false)} className="hover:text-primary transition-colors">Leaderboard</Link>
              <Link href="/about" onClick={() => setIsOpen(false)} className="hover:text-primary transition-colors">About</Link>
              <Link href="/games" onClick={() => setIsOpen(false)} className="hover:text-primary transition-colors">Games</Link>

              {/* Play Button inside mobile menu */}
              <Link href="/play" onClick={() => setIsOpen(false)}>
                <Button className="bg-primary hover:bg-primary/90 w-full">
                  <Play className="mr-2 h-4 w-4" />
                  Play Now
                </Button>
              </Link>
            </nav>
          </div>
        )}
      </header>
    </>
  )
}

export default Header
