import React from 'react'
export default function Resources(){
  return (
    <div className="space-y-4">
      <h3 className="text-xl font-semibold text-sky-700">Recursos y lecturas</h3>
      <ul className="mt-3 space-y-2 text-slate-700">
        <li><a className="text-emerald-500 font-semibold" href="https://www.gob.pe/institucion/onpe/noticias/538420-onpe-insta-a-electores-a-informarse-bien-para-emitir-un-voto-consciente-y-responsable" target="_blank" rel="noreferrer">ONPE — Infórmate para emitir un voto consciente</a></li>
        <li><a className="text-emerald-500 font-semibold" href="https://universidadean.edu.co/noticias/conoce-5-razones-que-demuestran-la-importancia-de-ejercer-un-voto-responsable" target="_blank" rel="noreferrer">Universidad EAN — 5 razones</a></li>
        <li><a className="text-emerald-500 font-semibold" href="https://www.anahuac.mx/mexico/EscuelasyFacultades/responsabilidadsocial/noticias/3-estrategias-para-promover-el-voto-responsable-en-jovenes" target="_blank" rel="noreferrer">Anáhuac — 3 estrategias</a></li>
      </ul>
    </div>
  )
}