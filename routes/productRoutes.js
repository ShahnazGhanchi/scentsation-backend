import express from "express";
import {
  getProducts,
  createProduct,
  getProductById,
} from "../controllers/productController.js";

import upload from "../config/cloudinary.js";

const router = express.Router();

// GET ALL PRODUCTS
router.get("/", getProducts);

// GET SINGLE PRODUCT
router.get("/:id", getProductById);

// CREATE PRODUCT
router.post("/", upload.single("image"), createProduct);

export default router;