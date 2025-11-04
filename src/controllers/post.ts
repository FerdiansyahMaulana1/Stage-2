import { Request, Response } from 'express';
import prisma from '../connection/client';

export const createPost = async (req: Request, res: Response): Promise<void> => {
  try {
    const { tittle, content, userId } = req.body;

    const post = await prisma.post.create({
      data: { tittle, content, userId },
    });

    res.status(201).json({
      message: 'Post berhasil dibuat',
      data: post,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Gagal membuat post' });
  }
};

export const getAllPosts = async (req: Request, res: Response): Promise<void> => {
  try {
    const posts = await prisma.post.findMany({
      include: { user: true },
    });

    res.status(200).json({
      message: 'Daftar post berhasil diambil',
      data: posts,
    });
  } catch (error) {
    res.status(500).json({ message: 'Gagal mengambil data post' });
  }
};
