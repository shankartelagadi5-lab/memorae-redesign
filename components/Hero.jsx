'use client'
import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="relative overflow-hidden p-8 bg-blob rounded-3xl">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

        {/* Left side */}
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
            Your Smarter <br /> Digital Memory
          </h1>

          <p className="mt-4 text-gray-600 dark:text-gray-300">
            Capture, recall, and ask — Memorae helps you find anything instantly.
          </p>

          <div className="mt-6 flex gap-4">
            <a className="px-5 py-3 rounded-lg bg-primary text-white">Live Demo</a>
            <a className="px-5 py-3 rounded-lg border border-gray-300 dark:border-gray-600">
              GitHub
            </a>
          </div>
        </div>

        {/* Right side mockup */}
        <div className="relative">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="w-full h-64 bg-white dark:bg-gray-800 rounded-2xl shadow flex items-center justify-center"
          >
            <div className="w-40 h-60 bg-gradient-to-b from-primary/20 to-blue-200 dark:from-gray-700 dark:to-gray-600 rounded-xl flex items-center justify-center">
              App Mockup
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  )
}
