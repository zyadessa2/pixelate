'use client'

import { useState, type FormEvent } from 'react'
import { ArrowUpRight, CircleCheck } from 'lucide-react'
import { submitContact } from './actions'

const fields = [
  { name: 'name', label: 'Name', type: 'text', autoComplete: 'name', required: true, maxLength: 100 },
  { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel', required: true, maxLength: 32 },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', required: false, maxLength: 254 },
  { name: 'companyName', label: 'Company name', type: 'text', autoComplete: 'organization', required: false, maxLength: 150 },
]

export default function ContactForm() {
  const [pending, setPending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending) return
    setPending(true)
    setError(null)
    try {
      const message = await submitContact(new FormData(event.currentTarget))
      if (message) setError(message)
      else setSent(true)
    } catch {
      setError('We couldn’t confirm your request. Please check your connection and try again.')
    } finally {
      setPending(false)
    }
  }

  return (
    <div className="rounded-3xl border border-white/10 bg-[#1a2229] p-6 sm:p-10 lg:col-start-2 lg:row-span-2 lg:row-start-1">
      {sent ? (
        <div role="status" className="py-16 text-center">
          <CircleCheck className="mx-auto mb-5" size={40} />
          <h2 className="text-2xl font-semibold">Thank you!</h2>
          <p className="mt-3 text-gray-300">We’ve received your details and will call you back.</p>
        </div>
      ) : (
        <form method="post" onSubmit={send}>
          <h2 className="mb-7 text-2xl font-medium">Request a call</h2>
          <fieldset disabled={pending} className="grid gap-5">
            {fields.map(({ label, ...input }) => (
              <label key={input.name} className="text-sm">
                {label} {!input.required && <span className="text-gray-400">(optional)</span>}
                <input {...input} className="mt-2 block w-full rounded-xl border border-white/20 bg-[#10161b] px-4 py-3 text-base focus:outline-2 focus:outline-white" />
              </label>
            ))}
            {error && <p role="alert" className="text-sm text-red-300">{error}</p>}
            <button type="submit" className="mt-2 flex cursor-pointer items-center justify-center gap-2 rounded-full bg-white py-3 font-medium text-[#0F1419] hover:bg-gray-200 disabled:opacity-60">
              {pending ? 'Sending…' : 'Submit'} <ArrowUpRight size={20} />
            </button>
          </fieldset>
        </form>
      )}
    </div>
  )
}
