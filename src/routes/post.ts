import express from 'express';
import { createPost, getAllPosts } from '../controllers/post';

const router = express.Router();

router.post('/create', createPost);
router.get('/get', getAllPosts);

export default router;
