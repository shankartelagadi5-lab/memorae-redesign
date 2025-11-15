'use client'
import FeatureCard from '../../components/FeatureCard'
import { motion } from 'framer-motion'

const features = [
  { title: 'AI Memory Index', desc: 'Organizes your data automatically.' },
  { title: 'Recall Engine', desc: 'Instant answers from your documents.' },
  { title: 'Source Sync', desc: 'Connect Drive, Email, Notion etc.' },
  { title: 'Knowledge Graph', desc: 'AI creates connections in data.' },
  { title: 'Encrypted Storage', desc: 'Your data stays private.' },
  { title: 'Semantic Search', desc: 'Search by meaning, not keywords.' }
]

export default function FeaturesPage() {
  return (
    <div>
      <h1 className="text-4xl font-bold text-center">All Features</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
        {features.map((f, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <FeatureCard title={f.title} desc={f.desc} />
          </motion.div>
        ))}
      </div>
    </div>
  )
}
