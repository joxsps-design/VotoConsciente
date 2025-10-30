import React from 'react'
import { motion } from 'framer-motion'

const tips = [
  {id:1, title:'Infórmate antes de elegir', body:'Lee hojas de vida, propuestas y trayectoria.'},
  {id:2, title:'Verifica fuentes oficiales', body:'Consulta ONPE y JNE para transparencia y finanzas.'},
  {id:3, title:'Piensa en tu comunidad', body:'Elige candidatos que mejoren tu ciudad o región.'},
  {id:4, title:'Dialoga y debate', body:'Organiza debates y comparte información veraz.'},
]

export default function Tips(){
  return (
    <div className="space-y-4">
      <motion.h3 initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} className="text-xl font-semibold text-sky-700">Tips para un voto consciente</motion.h3>
      <div className="mt-4 grid md:grid-cols-2 gap-4">
        {tips.map(t => (
          <motion.article key={t.id} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{delay: t.id*0.08}} className="card">
            <h4 className="font-semibold">{t.title}</h4>
            <p className="text-sm text-slate-600 mt-1">{t.body}</p>
          </motion.article>
        ))}
      </div>
    </div>
  )
}