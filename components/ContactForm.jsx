'use client'
import { useState } from 'react'

export default function ContactForm() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!form.name || !form.email || !form.message) {
      alert('Please fill all fields')
      return
    }

    setSubmitted(true)
  }

  if (submitted) {
    return <p className="text-green-500">Thank you! Your message was sent.</p>
  }

  return (
    <form className="space-y-4 p-6 bg-white dark:bg-gray-800 rounded-xl shadow"
      onSubmit={handleSubmit}
    >
      <div>
        <label className="block text-sm">Name</label>
        <input
          name="name"
          onChange={handleChange}
          className="w-full border p-2 rounded dark:bg-gray-700"
        />
      </div>

      <div>
        <label className="block text-sm">Email</label>
        <input
          name="email"
          type="email"
          onChange={handleChange}
          className="w-full border p-2 rounded dark:bg-gray-700"
        />
      </div>

      <div>
        <label className="block text-sm">Message</label>
        <textarea
          name="message"
          rows="4"
          onChange={handleChange}
          className="w-full border p-2 rounded dark:bg-gray-700"
        />
      </div>

      <button
        type="submit"
        className="px-5 py-2 bg-primary text-white rounded-lg">
        Send Message
      </button>
    </form>
  )
}
