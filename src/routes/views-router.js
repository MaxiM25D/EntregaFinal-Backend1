import { Router } from "express";
import { productManager } from "../managers/product-manager.js";
import { cartManager } from "../managers/cart-manager.js";

const router = Router();
const CART_ID = "6976488bd1a0f87699f8342a";

router.get("/products", async (req, res) => {
  const result = await productManager.getAll();

  res.render("products/index", {
    title: "Productos",
    products: result.docs,
    page: result.page,
    totalPages: result.totalPages,
    cartId: CART_ID
  });
});

router.get("/carts/:cid", async (req, res) => {
  const cart = await cartManager.getById(req.params.cid);

  res.render("carts/cart", {
    title: "Carrito",
    cart
  });
});

export default router;