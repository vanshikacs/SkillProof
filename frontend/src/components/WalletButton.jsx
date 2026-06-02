import React from 'react';
import { Wallet, LogOut } from 'lucide-react';
import { short } from '../utils/format';
export default function WalletButton({ wallet, onConnect, onDisconnect }){
  if(wallet) return <button onClick={onDisconnect} className="btn btn-ghost px-4 py-2 text-sm"><Wallet size={16}/>{short(wallet)}<LogOut size={14}/></button>;
  return <button onClick={onConnect} className="btn btn-primary px-4 py-2 text-sm"><Wallet size={16}/>Connect Wallet</button>;
}
