'use client'
import { useEffect, useState } from 'react'
export default function Page(){
  const [html, setHtml] = useState('<div class="embedded-page"><p>Carregando...</p></div>')
  useEffect(()=>{ fetch('/pages/usuarios_permissoes.html').then(r=>r.text()).then(t=>setHtml(t)).catch(()=>setHtml('<div class="embedded-page"><p>Erro ao carregar</p></div>')) }, [])
  return <div dangerouslySetInnerHTML={ __html: html } className="embedded-page" />
}