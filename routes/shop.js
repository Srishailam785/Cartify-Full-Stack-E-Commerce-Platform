const path = require("path");

const express = require("express");

const rootDir = require("../util/path");
const adminData = require("./admin");

const router = express.Router();

router.get("/", (req, res, next) => {
  const products = adminData.item;
  res.render("shop", { prods: products, pagetitle: "Shop", path: "/shop" });
});

module.exports = router;
