const path = require("path");

const express = require("express");

const addproduct = require("../controllers/products");

const router = express.Router();

// /admin/add-product => GET
router.get("/add-product", addproduct.getproduct);

// /admin/add-product => POST
router.post("/add-product", addproduct.postproduct);

router.get("/admin", addproduct.admin_edit_get);

router.post("/admin", addproduct.admin_edit_get);
exports.routes = router;
// exports.item = product;
