import React, { useState } from 'react'

export default function Login() {
  const [form, setForm] = useState({ name: '', email: '', state: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    // Yahan baad me backend se connect kar sakte ho (API call)
  }

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-18">
      <div className="max-w-xl mx-auto bg-slate-900/70 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl shadow-slate-950/50">
        <h2 className="text-4xl font-bold mb-2 text-center">Login</h2>
        <p className="text-sm text-slate-300 mb-4 text-center">
          Fill in your basic details to continue using the Fake News Detector dashboard UI.
        </p>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="name">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              value={form.name}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-700 bg-slate-950/60 px-3 py-2 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              placeholder="Enter your full name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-700 bg-slate-950/60 px-3 py-2 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              value={form.password}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-700 bg-slate-950/60 px-3 py-2 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              placeholder="Password"
            />
          </div>
          <button
            type="submit"
            className="w-full inline-flex justify-center items-center gap-2 px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-dark text-sm font-semibold transition-colors"
          >
            Login
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14" />
              <path d="M13 5l7 7-7 7" />
            </svg>
          </button>
        </form>
        <p className="text-[11px] text-slate-400 mt-4 text-center">
          * This is only UI. Connect to your backend to store user details securely.
        </p>
        {submitted && (
          <div className="mt-4 text-xs text-emerald-400 text-center">
            Demo success: form submitted locally!
          </div>
        )}
      </div>
    </section>
  )
}
