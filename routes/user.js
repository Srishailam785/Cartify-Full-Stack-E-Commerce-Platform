const express = require("express");

const rootDir = require("../util/path");
const adminData = require("./admin");
const product = require("../controllers/products");
const user = require("../controllers/user");
const router = express.Router();

router.get("/login", user.getlogin);
router.post("/login", user.postlogin);
router.get("/signup", user.getsignup);
router.post("/signup", user.postsignup);
router.post("/order", user.orderpage);
router.get("/order", user.getorderpage);
module.exports = router;
