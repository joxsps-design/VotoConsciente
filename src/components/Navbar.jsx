import React from 'react'
export default function Navbar(){
  return (
    <header className="backdrop-blur-sm bg-white/60 border-b sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-tr from-sky-500 to-emerald-300 rounded-lg flex items-center justify-center text-white font-bold shadow-lg">VC</div>
          <div>
            <h1 className="text-lg font-semibold text-sky-700">Voto <span className="text-emerald-600">Consciente</span></h1>
            <p className="text-xs text-slate-500">Elecciones Perú 2026 · Fe y Alegría n°17</p>
          </div>
        </div>
        <nav className="hidden md:flex gap-4 items-center">
          <a href="#inicio" className="nav-link">Inicio</a>
          <a href="#info" className="nav-link">Tips</a>
          <a href="#dont" className="nav-link">Lo que NO</a>
          <a href="#candidates" className="nav-link">Candidatos 2026</a>
          <a href="#resources" className="nav-link neon">Recursos</a>
        </nav>
      </div>
    </header>
  )
}