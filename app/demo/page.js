'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'

export default function DemoChat() {
  const [messages, setMessages] = useState([
    { from: 'ai', text: 'Hi! Ask me anything from your memory.' }
  ])

  const [input, setInput] = useState('')

  const send = () => {
    if (!input.trim()) return
    setMessages([...messages, { from: 'user', text: input }])
    setTimeout(() =>
      setMessages(m => [...m, { from: 'ai', text: 'Demo AI reply.' }])
    , 500)

    setInput('')
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold text-center">Demo Chat</h1>

      <div className="h-96 p-4 bg-white dark:bg-gray-800 rounded-xl shadow overflow-y-auto">
        {messages.map((msg, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`my-2 p-3 rounded-lg max-w-xs ${msg.from === 'user'
                ? 'ml-auto bg-primary text-white'
                : 'bg-gray-200 dark:bg-gray-700'
              }`}>
            {msg.text}
          </motion.div>
        ))}
      </div>

      <div className="flex gap-2">
        <input value={input} onChange={e => setInput(e.target.value)}
          className="flex-1 p-2 border dark:bg-gray-700 rounded" />

        <button onClick={send}
          className="px-4 bg-primary text-white rounded-lg">Send</button>
      </div>
    </div>
  )
}
