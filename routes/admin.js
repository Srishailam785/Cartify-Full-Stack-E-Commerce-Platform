const path = require("path");

const express = require("express");

const rootDir = require("../util/path");

const router = express.Router();

const product = [];

// /admin/add-product => GET
router.get("/add-product", (req, res, next) => {
  // res.sendFile(path.join(rootDir, "views", "add-product.html"));
  res.render("add-product", { pagetitle: "product-page", path: "/admin" });
});

// /admin/add-product => POST
router.post("/add-product", (req, res, next) => {
  const title = req.body.title.trim();
  if (title != "") {
    product.push({ title: title });
    // console.log(req.body);
    res.redirect("/");
  } else {
    res.redirect("/");
  }
});

exports.routes = router;
exports.item = product;
