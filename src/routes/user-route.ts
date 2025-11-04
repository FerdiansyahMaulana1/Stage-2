import express from 'express';
import { createUser, getAllUsers } from '../controllers/user-controller';

const router = express.Router();

router.post('/create', createUser);
router.get('/get', getAllUsers);

export default router;
