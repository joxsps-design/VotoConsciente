import React from 'react'
import { motion } from 'framer-motion'

export default function Home(){
  return (
    <section id="inicio" className="grid md:grid-cols-2 gap-8 items-center">
      <div>
        <motion.h2 initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{duration:0.6}} className="text-3xl md:text-4xl font-extrabold tracking-tight text-sky-700">Infórmate. Participa. <span className="text-emerald-600">Decide.</span></motion.h2>
        <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.2}} className="mt-4 text-slate-600">Voto Consciente es un proyecto educativo para Fe y Alegría N°17. Preparado para jóvenes, con recursos y herramientas para practicar el voto responsable en las Elecciones Perú 2026.</motion.p>
        <div className="mt-6 flex gap-3">
          <a href="#candidates" className="px-4 py-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50">Ver candidatos</a>
          <a href="#info" className="px-4 py-2 rounded-lg bg-sky-600 text-white font-semibold shadow hover:scale-[1.02] transform transition">Tips de voto</a>
        </div>
        <p className="mt-6 text-sm text-slate-500">Recuerda verificar: <strong>hojas de vida</strong>, <strong>finanzas</strong> y <strong>democracia interna</strong>.</p>
      </div>
      <div className="relative">
        <motion.div initial={{scale:0.98,opacity:0}} animate={{scale:1,opacity:1}} transition={{duration:0.7}} className="rounded-2xl p-6 bg-white/90 shadow-xl transform">
          <h3 className="font-semibold text-sky-700">Introducción a las Elecciones 2026</h3>
          <p className="mt-2 text-sm text-slate-600">En 2026, el Perú celebrará elecciones que definirán autoridades nacionales y locales. Es fundamental que la ciudadanía participe informada para fortalecer la democracia y elegir representantes con capacidad y ética.</p>
          <p className="mt-2 text-xs text-slate-400">Fecha estimada: 2026 (consulta calendario oficial en ONPE).</p>
        </motion.div>
        <div className="absolute -right-6 -bottom-6 w-44 h-44 rounded-2xl bg-gradient-to-tr from-emerald-200 to-sky-200 opacity-80 blur-2xl"></div>
      </div>
    </section>
  )
}