import React from 'react'
export default function Dont(){
  const list = [
    'No vender tu voto ni aceptar dinero a cambio.',
    'No votar sin conocer propuestas ni antecedentes.',
    'No difundir información no verificada o fake news.',
    'No dejar que otros decidan por ti sin informarte.'
  ]
  return (
    <div className="space-y-4">
      <h3 className="text-xl font-semibold text-sky-700">Lo que NO debemos hacer</h3>
      <ul className="mt-3 list-disc list-inside text-slate-600">
        {list.map((l,i)=>(<li key={i}>{l}</li>))}
      </ul>
    </div>
  )
}