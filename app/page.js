'use client'
import Hero from '../components/Hero'
import FeatureCard from '../components/FeatureCard'
import HowItWorks from '../components/HowItWorks'
import { motion } from 'framer-motion'

export default function Home() {

  const features = [
    { title: 'Recall Anything', desc: 'Search notes, docs, calls instantly.' },
    { title: 'AI Suggestions', desc: 'Smart recommendations based on context.' },
    { title: 'Privacy First', desc: 'Your data stays safe & encrypted.' }
  ]

  return (
    <div className="space-y-20">
      <Hero />

      {/* Features Section */}
      <section>
        <h2 className="text-3xl font-semibold text-center">Core Features</h2>
        <p className="text-center text-gray-600 mt-2">Built for productivity</p>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div key={i} whileHover={{ y: -6 }}>
              <FeatureCard title={f.title} desc={f.desc} />
            </motion.div>
          ))}
        </div>
      </section>

      <HowItWorks />

      {/* Testimonials */}
      <section className="mt-20">
        <h2 className="text-3xl font-semibold text-center">What People Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow">“Amazing tool!” — Alex</div>
          <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow">“AI recall is brilliant.” — Priya</div>
          <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow">“Feels like a second brain.” — John</div>
        </div>
      </section>
    </div>
  )
}
