const path = require("path");

const express = require("express");

const addproduct = require("../controllers/products");

const router = express.Router();

// /admin/add-product => GET
router.get("/add-product", addproduct.getproduct);

// /admin/add-product => POST
router.post("/add-product", addproduct.postproduct);

// /admin page
router.get("/admin", addproduct.admin_page);

// admin page product delete
router.post("/delete", addproduct.admin_delete);

//admin page product edit
router.post("/Edit", addproduct.admin_edit);
router.post("/product-detail-update", addproduct.admin_edit_post);

//admin page product add
router.post("/add", addproduct.admin_add);

exports.routes = router;
// exports.item = product;
