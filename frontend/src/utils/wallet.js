export async function connectWallet(){
  if(!window.ethereum){
    const demo = '0x7A1E00000000000000000000000000000000A11C';
    localStorage.setItem('skillproof_wallet', demo);
    return { address: demo, demo: true, message: 'MetaMask not found. Demo wallet connected.' };
  }
  const accounts = await window.ethereum.request({ method:'eth_requestAccounts' });
  localStorage.setItem('skillproof_wallet', accounts[0]);
  return { address: accounts[0], demo:false };
}
export function getStoredWallet(){ return localStorage.getItem('skillproof_wallet') || ''; }
export function disconnectWallet(){ localStorage.removeItem('skillproof_wallet'); }
