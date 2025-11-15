export default function HowItWorks() {
  return (
    <section className="mt-16">
      <h2 className="text-3xl font-semibold text-center">How it works</h2>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow">
          <strong>1. Connect</strong>
          <p className="text-sm text-gray-600 dark:text-gray-400">Add your apps & documents</p>
        </div>

        <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow">
          <strong>2. Organize</strong>
          <p className="text-sm text-gray-600 dark:text-gray-400">AI builds your memory graph</p>
        </div>

        <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow">
          <strong>3. Ask</strong>
          <p className="text-sm text-gray-600 dark:text-gray-400">Get instant answers</p>
        </div>

      </div>
    </section>
  )
}
