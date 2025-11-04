import { Request, Response } from 'express';
import prisma from '../connection/client';

export const createUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email } = req.body;

    const user = await prisma.user.create({
      data: { name, email },
    });

    res.status(201).json({
      message: 'User berhasil dibuat',
      data: user,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Gagal membuat user' });
  }
};

export const getAllUsers = async (req: Request, res: Response): Promise<void> => {
  try {
    const users = await prisma.user.findMany({
      include: { posts: true },
    });

    res.status(200).json({
      message: 'Daftar user berhasil diambil',
      data: users,
    });
  } catch (error) {
    res.status(500).json({ message: 'Gagal mengambil data user' });
  }
};
