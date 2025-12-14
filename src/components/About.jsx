import React from 'react'
import { Link } from "react-router-dom";
export default function About() {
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
    <section className="bg-slate-900/60 border-y border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="max-w-3xl">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">About this Application</h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-4">
            This is a frontend template for a Fake News Detection web application. It is built
            with React and Tailwind CSS and is fully responsive for mobile, tablet, and desktop
            screens.
          </p>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-4">
            You can connect this UI with any backend API that performs fake news classification
            using NLP models. Simply update the API endpoint inside the detection form component
            to send the news text and display the prediction results.
          </p>
          <ul className="list-disc list-inside text-sm sm:text-base text-slate-300 space-y-1 mb-4">
            <li>Modern sticky navbar with navigation links.</li>
            <li>Hero section to describe your project.</li>
            <li>About section for project explanation / viva.</li>
            <li>Login section to capture basic user details.</li>
            <li>Detection section with news input and result card.</li>
          </ul>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            This structure is perfect for academic projects, minor/major project submissions,
            and quick demos where you want a clean interface for your fake news detection model.
          </p>
        </div>
      </div>
    </section>
    </>
  )
}
