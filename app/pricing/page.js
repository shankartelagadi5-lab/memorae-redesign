export default function Pricing() {

  const plans = [
    { name: 'Basic', price: 'Free', features: ['Limited storage', 'Basic recall'] },
    { name: 'Pro', price: '$9/mo', features: ['Unlimited storage', 'Priority recall'] },
    { name: 'Enterprise', price: 'Custom', features: ['Teams', 'Admin tools'] }
  ]

  return (
    <div>
      <h1 className="text-4xl font-bold text-center">Pricing</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
        {plans.map((p, i) => (
          <div key={i}
            className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow">
            <h2 className="text-2xl font-semibold">{p.name}</h2>
            <p className="text-xl text-primary font-bold mt-2">{p.price}</p>

            <ul className="mt-4 space-y-1">
              {p.features.map((f, j) => <li key={j}>• {f}</li>)}
            </ul>

          </div>
        ))}
      </div>
    </div>
  )
}
