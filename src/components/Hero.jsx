import React from 'react'

export default function Hero() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 grid md:grid-cols-2 gap-10 items-center">
      <div>
        <p className="text-xs font-semibold tracking-[0.2em] text-primary-light uppercase mb-3">
          Fake News Detecting Web App
        </p>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
          Detect fake news
          <span className="text-primary-light block">using NLP powered systems.</span>
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6 max-w-xl">
          This React + Tailwind frontend is ready to connect with your fake news detection API.
          Paste any news headline or article, send it to your backend model, and show the prediction
          with a clean, responsive UI.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href="#detect"
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary hover:bg-primary-dark text-sm font-medium transition-colors"
          >
            Try Detection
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
          </a>
          <a
            href="#about"
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-slate-700 hover:border-primary-light text-sm font-medium transition-colors"
          >
            Learn More
          </a>
        </div>
      </div>

      <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-5 sm:p-6 shadow-xl shadow-slate-950/50">
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-medium text-slate-400 uppercase tracking-wide">
            Demo Preview
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary-light border border-primary/30">
            Frontend Only
          </span>
        </div>
        <div className="space-y-3 text-xs">
          <div className="text-slate-400">Sample input</div>
          <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-3 text-slate-300">
            "Breaking: Government announces new digital literacy program for rural schools."
          </div>
          <div className="grid grid-cols-2 gap-3 mt-3">
            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-3">
              <div className="text-slate-400 mb-1">Predicted label</div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span className="font-semibold text-emerald-300 text-xs">Likely Real</span>
              </div>
            </div>
            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-3">
              <div className="text-slate-400 mb-1">Confidence</div>
              <div className="text-sm font-semibold">87.2%</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
