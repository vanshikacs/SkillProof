import { readDb, writeDb } from '../utils/localDb.js';
export function listIssuers(req,res){res.json({issuers:readDb().issuers});}
export function addIssuer(req,res){const db=readDb(); const issuer={wallet:req.body.wallet,name:req.body.name||'Verified Issuer',authorized:req.body.authorized!==false}; db.issuers.push(issuer); writeDb(db); res.status(201).json({issuer});}
export function checkIssuer(req,res){const issuer=readDb().issuers.find(i=>i.wallet?.toLowerCase()===req.params.wallet.toLowerCase()); res.json({authorized:Boolean(issuer?.authorized), issuer:issuer||null});}
