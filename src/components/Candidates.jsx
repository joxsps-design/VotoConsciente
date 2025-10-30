import React from 'react'
import { motion } from 'framer-motion'

const sample = [
  {id:'A', name:'María Ramos', role:'Docente', finances:'Presentados', demo:'Sí'},
  {id:'B', name:'Carlos Vega', role:'Empresario', finances:'Incompletos', demo:'No claro'},
  {id:'C', name:'Lucía Huamán', role:'Activista', finances:'Presentados', demo:'Sí'},
]

export default function Candidates(){
  return (
    <div className="space-y-4">
      <h3 className="text-xl font-semibold text-sky-700">Candidatos 2026 (simulados)</h3>
      <div className="mt-4 grid md:grid-cols-3 gap-4">
        {sample.map(s=>(
          <motion.div key={s.id} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} className="card">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-sky-400 to-emerald-300 text-white flex items-center justify-center font-bold">{s.id}</div>
              <div>
                <div className="font-semibold text-sky-700">{s.name}</div>
                <div className="text-xs text-slate-500">{s.role}</div>
              </div>
            </div>
            <p className="mt-3 text-sm text-slate-600">Finanzas: <strong>{s.finances}</strong> · Democracia interna: <strong>{s.demo}</strong></p>
            <div className="mt-4 flex gap-2">
              <button className="px-3 py-1 rounded-lg bg-sky-600 text-white text-sm">Votar</button>
              <button className="px-3 py-1 rounded-lg border text-sm">Ver ficha</button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}