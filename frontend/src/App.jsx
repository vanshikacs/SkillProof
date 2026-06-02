import React,{useState} from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import CandidatePortal from './pages/CandidatePortal';
import UploadCredential from './pages/UploadCredential';
import IssuerConsole from './pages/IssuerConsole';
import RecruiterVerify from './pages/RecruiterVerify';
import PublicProfile from './pages/PublicProfile';
import Dashboard from './pages/Dashboard';
import { connectWallet, disconnectWallet, getStoredWallet } from './utils/wallet';
import { hasContract } from './blockchain/contract';
export default function App(){const [page,setPage]=useState('home');const [wallet,setWallet]=useState(getStoredWallet());const [notice,setNotice]=useState('');async function onConnect(){try{const r=await connectWallet();setWallet(r.address); if(r.message)setNotice(r.message)}catch(e){setNotice(e.message)}}function onDisconnect(){disconnectWallet();setWallet('')}return <div className="min-h-screen bg-paper text-slate-950"><Navbar page={page} setPage={setPage} wallet={wallet} onConnect={onConnect} onDisconnect={onDisconnect}/>{notice&&<div className="mx-auto mt-4 max-w-7xl px-5"><div className="rounded-2xl border border-indigo-200 bg-indigo-50 p-3 text-sm font-bold text-brand">{notice}</div></div>}<div className="mx-auto mt-4 max-w-7xl px-5"><div className={`rounded-2xl border p-3 text-sm font-bold ${hasContract?'border-emerald-200 bg-emerald-50 text-emerald-700':'border-amber-200 bg-amber-50 text-amber-800'}`}>{hasContract?'Blockchain mode active. Credentials can be anchored on-chain.':'Local proof mode enabled. Blockchain contract not connected.'}</div></div>{page==='home'&&<Home setPage={setPage}/>} {page==='candidate'&&<CandidatePortal wallet={wallet} setPage={setPage}/>} {page==='upload'&&<UploadCredential wallet={wallet} setPage={setPage}/>} {page==='issuer'&&<IssuerConsole wallet={wallet}/>} {page==='verify'&&<RecruiterVerify/>} {page==='public'&&<PublicProfile wallet={wallet}/>} {page==='dashboard'&&<Dashboard/>}<footer className="mx-auto max-w-7xl px-5 py-10 text-sm text-slate-500">SkillProof — Proof-of-Skill Network. Designed for professional, institutional credential verification.</footer></div>}
