'use client'
import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="w-full py-4 bg-transparent border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6">

        {/* Logo */}
        <Link href="/" className="font-bold text-xl text-primary">
          Memorae
        </Link>

        {/* Menu */}
        <div className="hidden md:flex gap-6 text-gray-600 dark:text-gray-300">
          <Link href="/features">Features</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/demo">Demo</Link>
        </div>

        {/* CTA */}
        <div>
          <Link
            href="/pricing"
            className="px-4 py-2 rounded-lg bg-primary text-white font-medium">
            Get Started
          </Link>
        </div>

      </div>
    </nav>
  )
}
