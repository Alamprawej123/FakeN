import React, { useState } from 'react'
import { Link } from "react-router-dom";
export default function Navbar() {
  return (
    <>
    <header className="border-b border-slate-800 bg-slate-900/70 backdrop-blur sticky top-0 z-30">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <button
          className="flex items-center gap-2 focus:outline-none"
        >
          <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center font-bold text-sm">
            FN
          </div>
          <span className="font-semibold tracking-tight hidden sm:inline">
            Fake News Detector
          </span>
        </button>

        <div className="hidden md:flex items-center gap-6 text-sm">
          <button
            className="hover:text-primary-light transition-colors"
          >
             <Link to="/">Home</Link>
          </button>
          <button
            className="hover:text-primary-light transition-colors"
          >
             <Link to="/detect">Detect</Link>
          </button>
          <button
            className="hover:text-primary-light transition-colors"
          >
            <Link to="/about">About</Link>
          </button>
          <button
            className="px-4 py-1.5 rounded-full bg-primary hover:bg-primary-dark transition-colors text-sm font-medium"
          >
            <Link to="/login">Login</Link>
          </button>
        </div>

        <button
          className="md:hidden inline-flex items-center justify-center p-2 rounded-lg border border-slate-700 hover:border-primary-light hover:text-primary-light transition-colors"
          aria-label="Open main menu"
        >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" d="M6 18L18 6M6 6l12 12" />
            </svg>
        </button>
      </nav>
        <div className="md:hidden max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-3 space-y-1">
          <button
            className="block w-full text-left px-3 py-2 rounded-md text-sm hover:bg-slate-800"
          >
            Home
          </button>
          <button
            onClick={() => scrollToSection('detect')}
            className="block w-full text-left px-3 py-2 rounded-md text-sm hover:bg-slate-800"
          >
            Detect
          </button>
          <button
            onClick={() => scrollToSection('about')}
            className="block w-full text-left px-3 py-2 rounded-md text-sm hover:bg-slate-800"
          >
            About
          </button>
          <button
            onClick={() => scrollToSection('login')}
            className="block w-full text-left px-3 py-2  text-sm bg-primary/10 border border-primary/40 rounded-lg"
          >
            Login
          </button>
        </div>
    </header>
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
    </>
  )
}
