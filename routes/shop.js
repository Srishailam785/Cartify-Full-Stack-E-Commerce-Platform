const path = require("path");

const express = require("express");

const rootDir = require("../util/path");
const adminData = require("./admin");
const product = require("../controllers/products");

const router = express.Router();

router.get("/", product.printproduct);

// get cart
router.get("/admin/cart", product.cart);

//post cart
router.post("/admin/cart", product.postCart);

router.post("/cart-delete-item", product.deleteCartItem);

//product-detail

router.post("/admin:productId", product.productDetail);

// router.get("/checkout", product.checkout);
router.post("/checkout", product.checkout);

module.exports = router;
