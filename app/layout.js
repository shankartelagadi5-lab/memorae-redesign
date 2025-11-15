'use client'
import '../styles/globals.css'
import { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function RootLayout({ children }) {

  const [dark, setDark] = useState(false)

  useEffect(() => {
    if (dark) document.documentElement.classList.add('dark')
    else document.documentElement.classList.remove('dark')
  }, [dark])

  return (
    <html lang="en">
      <body className="bg-white dark:bg-gray-900 dark:text-white transition-colors">

        <button
          onClick={() => setDark(!dark)}
          className="fixed top-4 right-4 px-3 py-2 bg-gray-800 text-white rounded-lg">
          {dark ? "Light" : "Dark"}
        </button>

        <Navbar />

        <main className="max-w-6xl mx-auto px-6 py-10">
          {children}
        </main>

        <Footer />

      </body>
    </html>
  )
}
