import React from 'react';
import { FileSearch } from 'lucide-react';
export default function EmptyState({title='Nothing here yet',text='Records will appear here when available.'}){return <div className="panel p-10 text-center"><FileSearch className="mx-auto text-slate-400" size={38}/><h3 className="mt-4 font-black text-slate-900">{title}</h3><p className="mt-2 text-sm text-slate-500">{text}</p></div>}
