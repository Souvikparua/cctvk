"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image" 
import { Phone, Mail, Tag, ChevronDown, Grid3x3, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)

  const navLinks = [
    { href: "/", label: "HOME", hasDropdown: true },
    { href: "/services", label: "SERVICES", hasDropdown: true },
    { href: "/portfolio", label: "BRANDS", hasDropdown: false },
    { href: "/portfolio", label: "PROJECTS", hasDropdown: false },
    { href: "/about", label: "BLOG", hasDropdown: true },
    { href: "/contact", label: "CONTACT", hasDropdown: false },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#1a2332]">
      {/* Top Bar */}
      <div className="bg-[#151d2a] border-b border-gray-700/30">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-12 text-sm">
            {/* Promotional Message */}
            <div className="flex items-center gap-2 text-white/90">
              <Tag size={16} className="text-white" />
              <span>Get 50% discount for new CCTV installation</span>
            </div>

            {/* Contact Info */}
            <div className="hidden md:flex items-center gap-6">
              <a href="tel:(123)202-9296" className="flex items-center gap-2 text-white/90 hover:text-white transition-colors">
                <Phone size={16} />
                <span>Call us: (123) 202-9296</span>
              </a>
              <a href="mailto:contact@ucam-cctv.com" className="flex items-center gap-2 text-white/90 hover:text-white transition-colors">
                <Mail size={16} />
                <span>Message us: contact@ucam-cctv.com</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center group">
            <Image
              src="/logo.png"
              alt="Cygnatrix IT Logo"
              width={180} 
              height={60}  
              className="h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <div 
                key={link.label}
                className="relative group"
                onMouseEnter={() => link.hasDropdown && setOpenDropdown(link.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  href={link.href}
                  className="flex items-center gap-1 text-white hover:text-gray-300 transition-colors font-medium text-sm tracking-wide"
                >
                  {link.label}
                  {link.hasDropdown && <ChevronDown size={14} />}
                </Link>
              </div>
            ))}
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-4">
            {/* CTA Button */}
            <Button 
              asChild 
              className="hidden lg:block bg-[#e63946] hover:bg-[#d62839] text-white border-none font-bold uppercase tracking-wide px-6 text-sm"
            >
              <Link href="/contact">GET A FREE QUOTE</Link>
            </Button>

            {/* Menu Icon */}
            <button
              className="p-2 text-white hover:bg-white/10 rounded transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Grid3x3 size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden py-6 space-y-4 border-t border-gray-700/30 animate-fade-in">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="flex items-center justify-between text-white hover:text-gray-300 transition-colors font-medium py-2 px-4 hover:bg-white/5 rounded-lg"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <span>{link.label}</span>
                {link.hasDropdown && <ChevronDown size={16} />}
              </Link>
            ))}
            <div className="px-4 pt-4">
              <Button 
                asChild 
                className="w-full bg-[#e63946] hover:bg-[#d62839] text-white border-none font-bold uppercase"
              >
                <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)}>GET A FREE QUOTE</Link>
              </Button>
            </div>
            {/* Mobile Contact Info */}
            <div className="px-4 pt-4 space-y-3 border-t border-gray-700/30 md:hidden">
              <a href="tel:(123)202-9296" className="flex items-center gap-2 text-white/90 hover:text-white transition-colors">
                <Phone size={16} />
                <span>Call us: (123) 202-9296</span>
              </a>
              <a href="mailto:contact@ucam-cctv.com" className="flex items-center gap-2 text-white/90 hover:text-white transition-colors">
                <Mail size={16} />
                <span>Message us: contact@ucam-cctv.com</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}