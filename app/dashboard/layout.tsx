
'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const PAGES = [
  { key: 'clientes', label: 'Clientes' },
  { key: 'ctos', label: 'CTOs' },
  { key: 'financeiro', label: 'Financeiro' },
  { key: 'relatorios', label: 'Relatórios' },
  { key: 'usuarios_permissoes', label: 'Usuários & Permissões' }
]

export default function DashboardLayout({ children }: { children: React.ReactNode }){
  const pathname = usePathname() || ''
  const active = pathname.split('/').pop() || 'clientes'
  return (
    <div className="flex min-h-screen">
      <aside className="w-64 bg-gradient-to-b from-[#071017] to-[#0b1114] p-6 flex flex-col">
        <div className="text-accent font-bold text-lg mb-6">Turbo33</div>
        <nav className="flex-1 space-y-2">
          {PAGES.map(p=> (
            <Link key={p.key} href={'/dashboard/'+p.key}><a className={(active===p.key? 'active ':'') + 'block py-2 px-3 rounded-md text-slate-300'}>{p.label}</a></Link>
          ))}
        </nav>
        <div className="text-slate-400 text-sm mt-6">v1.0</div>
      </aside>
      <main className="flex-1 bg-[#071014] p-6">
        <header className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">{active.charAt(0).toUpperCase()+active.slice(1)}</h2>
          <div className="flex items-center gap-3">
            <div className="text-sm text-slate-300">Turbo33</div>
            <button onClick={()=>window.location.href = '/'} className="px-3 py-2 rounded-md border border-white/6 text-sm">Sair</button>
          </div>
        </header>
        <section className="space-y-6">
          {children}
        </section>
      </main>
    </div>
  )
}
