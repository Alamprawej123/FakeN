import React from 'react'
import {Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Login from './components/Login'
import NewsForm from './components/NewsForm'

export default function App() {
  return (
     <>
      <Routes>
        <Route path="/" element={<Navbar />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/detect" element={<NewsForm />} />
      </Routes>
    </>
  )
}