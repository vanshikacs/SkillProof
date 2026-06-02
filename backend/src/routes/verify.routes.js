import { Router } from 'express';
import { verifyProof } from '../controllers/verify.controller.js';
const r=Router(); r.get('/:proofId',verifyProof); export default r;
