import { Router } from 'express';
import { upload } from '../middleware/upload.js';
import { listAchievements, studentAchievements, uploadAchievement, anchorAchievement, verifyAchievement, revokeAchievement } from '../controllers/achievement.controller.js';
const r=Router(); r.get('/',listAchievements); r.get('/student/:wallet',studentAchievements); r.post('/upload',upload.single('proof'),uploadAchievement); r.patch('/:proofId/anchor',anchorAchievement); r.patch('/:proofId/verify',verifyAchievement); r.patch('/:proofId/revoke',revokeAchievement); export default r;
