'use client'
import ContactForm from '../../components/ContactForm'

export default function ContactPage() {
  return (
    <div>
      <h1 className="text-4xl font-bold">Contact Us</h1>
      <p className="mt-2 text-gray-600">We’d love to hear from you.</p>

      <div className="mt-10 max-w-xl">
        <ContactForm />
      </div>
    </div>
  )
}
