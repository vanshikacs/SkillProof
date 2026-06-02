import multer from 'multer';
import path from 'path';
const storage=multer.diskStorage({destination:'backend/uploads',filename:(req,file,cb)=>{const safe=file.originalname.replace(/[^a-zA-Z0-9._-]/g,'_');cb(null,`${Date.now()}-${safe}`)}});
export const upload=multer({storage,limits:{fileSize:8*1024*1024},fileFilter:(req,file,cb)=>{const ok=['.pdf','.png','.jpg','.jpeg'].includes(path.extname(file.originalname).toLowerCase());cb(ok?null:new Error('Only PDF, PNG, JPG files are allowed'),ok);}});
