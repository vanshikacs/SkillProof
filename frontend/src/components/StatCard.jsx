import React from 'react';
export default function StatCard({label,value,sub}){return <div className="panel p-6"><p className="text-sm font-bold text-slate-500">{label}</p><p className="mt-3 text-4xl font-black text-slate-950">{value}</p>{sub&&<p className="mt-2 text-sm text-slate-500">{sub}</p>}</div>}
