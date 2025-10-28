
'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'

export default function LoginPage(){
  const [user,setUser]=useState('')
  const [pass,setPass]=useState('')
  const router = useRouter()
  function login(){ if(user==='admin' && pass==='1234'){ router.push('/dashboard/clientes') } else { alert('Usuário ou senha incorretos') } }
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[#06080a] text-[#eaf6f7]">
      <motion.div initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{duration:0.45}} className="w-full max-w-md bg-gradient-to-b from-white/2 to-transparent p-8 rounded-xl border border-white/5 shadow-2xl text-center">
        <h1 className="text-2xl font-semibold mb-2">Turbo33</h1>
        <p className="text-sm text-slate-400 mb-4">Faça login para acessar o painel</p>
        <input className="w-full p-3 rounded-lg mb-3 bg-transparent border border-white/6" placeholder="Usuário" value={user} onChange={(e)=>setUser(e.target.value)} />
        <input className="w-full p-3 rounded-lg mb-4 bg-transparent border border-white/6" placeholder="Senha" type="password" value={pass} onChange={(e)=>setPass(e.target.value)} />
        <button onClick={login} className="w-full py-3 rounded-lg font-semibold bg-gradient-to-r from-accent to-[#13aeb6] text-[#012]">Entrar</button>
        <p className="text-xs text-slate-500 mt-3">Use <strong>admin</strong> / <strong>1234</strong></p>
      </motion.div>
    </div>
  )
}
