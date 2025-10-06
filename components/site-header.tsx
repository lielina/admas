"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { useState } from "react"
import Image from "next/image"

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-3 ">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-wYqIbDoyvkGUq9zLgGe9bgy072zEzZ.png"
            alt="AHYDA Logo"
            width={60}
            height={60}
            className="h-12 w-auto"
          />
          <div className="flex flex-col">
            <span className="text-lg font-bold leading-tight text-foreground">AHYDA</span>
            <span className="text-xs text-muted-foreground hidden sm:block">Youth Development</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 px-4">
          <Link href="#about" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            About
          </Link>
          <Link href="#programs" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            Programs
          </Link>
          <Link href="#impact" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            Impact
          </Link>
          <Link
            href="#get-involved"
            className="text-sm font-medium text-foreground hover:text-primary transition-colors"
          >
            Get Involved
          </Link>
          <Link href="#contact" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-3 px-4">
          <Button asChild className="hidden sm:inline-flex">
            <Link href="#donate">Donate</Link>
          </Button>

          {/* Mobile Menu Button */}
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            <span className="sr-only">Toggle menu</span>
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border">
          <nav className="container mx-auto max-w-7xl px-8 md:px-16 lg:px-24 py-6 flex flex-col gap-4">
            <Link
              href="#about"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </Link>
            <Link
              href="#programs"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Programs
            </Link>
            <Link
              href="#impact"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Impact
            </Link>
            <Link
              href="#get-involved"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Get Involved
            </Link>
            <Link
              href="#contact"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </Link>
            <Button asChild className="w-full">
              <Link href="#donate">Donate</Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
  )
}