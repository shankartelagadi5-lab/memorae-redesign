export default function FeatureCard({ title, desc }) {
  return (
    <div className="p-6 bg-white dark:bg-gray-800 rounded-2xl shadow hover:shadow-lg transition-shadow">
      <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center text-primary font-bold">
        AI
      </div>

      <h4 className="mt-4 font-semibold">{title}</h4>

      <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
        {desc}
      </p>
    </div>
  )
}
