import React from 'react'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Tips from './components/Tips'
import Dont from './components/Dont'
import Candidates from './components/Candidates'
import Resources from './components/Resources'

export default function App(){
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 to-white text-slate-900">
      <Navbar />
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-12">
        <Home />
        <section id="info"><Tips /></section>
        <section id="dont"><Dont /></section>
        <section id="candidates"><Candidates /></section>
        <section id="resources"><Resources /></section>
      </main>
      <footer className="border-t py-6 text-center text-sm text-slate-600">© 2025 Fe y Alegría N°17 — Voto Consciente · Elecciones Perú 2026</footer>
    </div>
  )
}