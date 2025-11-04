import { Request, Response } from "express";
import prisma from "../connection/client";

// GET /products
export const getProducts = async (req: Request, res: Response) => {
  try {
    const products = await prisma.product.findMany();
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: "Gagal mengambil data produk" });
  }
};

// GET /products/:id
export const getProductById = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const product = await prisma.product.findUnique({
      where: { id: Number(id) },
    });
    if (!product)
      return res.status(404).json({ error: "Produk tidak ditemukan" });
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: "Gagal mengambil data produk" });
  }
};

// POST /products
export const createProduct = async (req: Request, res: Response) => {
  const { name, price } = req.body;
  try {
    const newProduct = await prisma.product.create({
      data: { name, price: parseFloat(price) },
    });
    res.status(201).json(newProduct);
  } catch (error) {
    res.status(400).json({ error: "Gagal membuat produk" });
  }
};

// PUT /products/:id
export const updateProduct = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { name, price } = req.body;
  try {
    const updated = await prisma.product.update({
      where: { id: Number(id) },
      data: { name, price: parseFloat(price) },
    });
    res.json(updated);
  } catch (error) {
    res.status(400).json({ error: "Gagal memperbarui produk" });
  }
};

// DELETE /products/:id
export const deleteProduct = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    await prisma.product.delete({
      where: { id: Number(id) },
    });
    res.json({ message: "Produk berhasil dihapus" });
  } catch (error) {
    res.status(400).json({ error: "Gagal menghapus produk" });
  }
};
