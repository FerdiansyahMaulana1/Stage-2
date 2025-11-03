import { Router } from "express";
import { getCartItems, addCartItem, deleteCartItem } from "../controllers/cart-controller";

const router = Router();

router.get("/cart", getCartItems);
router.post("/cart", addCartItem);
router.delete("/cart/:id", deleteCartItem);

export default router;
