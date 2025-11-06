import { Router } from "express";
import {
  listProducts,
  getProduct,
  addProduct,
  editProduct,
  removeProduct,
} from "../controllers/productController.js";

const router = Router();

router.get("/", listProducts);
router.get("/:id", getProduct);
router.post("/", addProduct);
router.put("/:id", editProduct);
router.delete("/:id", removeProduct);

export default router;


