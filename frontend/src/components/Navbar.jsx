import React from 'react';
import { ShieldCheck } from 'lucide-react';
import WalletButton from './WalletButton';
const tabs = [['home','Home'],['candidate','Candidate'],['issuer','Issuer'],['verify','Verify'],['dashboard','Dashboard']];
export default function Navbar({ page, setPage, wallet, onConnect, onDisconnect }){
 return <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl">
  <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
   <button onClick={()=>setPage('home')} className="flex items-center gap-2 font-black tracking-tight text-slate-950"><span className="grid h-9 w-9 place-items-center rounded-2xl bg-brand text-white shadow-card"><ShieldCheck size={18}/></span><span className="text-xl">SkillProof</span></button>
   <nav className="hidden items-center gap-1 md:flex">{tabs.map(([id,label])=><button key={id} onClick={()=>setPage(id)} className={`rounded-xl px-4 py-2 text-sm font800 ${page===id?'bg-slate-950 text-white':'text-slate-600 hover:bg-slate-100'}`}>{label}</button>)}</nav>
   <div className="flex items-center gap-3"><button onClick={()=>setPage('verify')} className="hidden rounded-xl border border-slate-200 px-4 py-2 text-sm font-bold text-slate-700 md:inline-flex">For verifiers</button><WalletButton wallet={wallet} onConnect={onConnect} onDisconnect={onDisconnect}/></div>
  </div>
  <div className="grid grid-cols-5 gap-1 border-t border-slate-100 p-2 md:hidden">{tabs.map(([id,label])=><button key={id} onClick={()=>setPage(id)} className={`rounded-xl px-2 py-2 text-xs font-bold ${page===id?'bg-slate-950 text-white':'bg-white text-slate-600'}`}>{label}</button>)}</div>
 </header>
}
