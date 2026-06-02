import { Router } from 'express';
import { listIssuers, addIssuer, checkIssuer } from '../controllers/issuer.controller.js';
const r=Router(); r.get('/',listIssuers); r.post('/',addIssuer); r.get('/check/:wallet',checkIssuer); export default r;
