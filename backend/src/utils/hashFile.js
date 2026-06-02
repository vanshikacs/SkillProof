import fs from 'fs';
import crypto from 'crypto';
export function hashFile(filePath){const buffer=fs.readFileSync(filePath);return crypto.createHash('sha256').update(buffer).digest('hex');}
export function proofId(){return `SP-2026-${Math.floor(1000+Math.random()*9000)}`;}
