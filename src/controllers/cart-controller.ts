import { Request, Response } from "express";
import { cartItems } from "../data/cartData";
import { CartItem } from "../types/cart";

// GET /cart → ambil semua item
export const getCartItems = (req: Request, res: Response) => {
  res.json(cartItems);
};

// POST /cart → tambah item baru
export const addCartItem = (req: Request, res: Response) => {
  const { name, price, quantity } = req.body;

  if (!name || !price || !quantity) {
    return res.status(400).json({ error: "Data tidak lengkap" });
  }

  const newItem: CartItem = {
    id: cartItems.length + 1,
    name,
    price: Number(price),
    quantity: Number(quantity),
  };

  cartItems.push(newItem);
  res.status(201).json(newItem);
};

// DELETE /cart/:id → hapus item
export const deleteCartItem = (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const index = cartItems.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Item tidak ditemukan" });
  }

  cartItems.splice(index, 1);
  res.json({ message: "Item berhasil dihapus" });
};
