import { Router } from 'express';
import { getProfile, saveProfile } from '../controllers/profile.controller.js';
const r=Router(); r.get('/:wallet',getProfile); r.post('/',saveProfile); export default r;
