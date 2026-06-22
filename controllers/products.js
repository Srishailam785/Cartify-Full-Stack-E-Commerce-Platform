const Product = require("../models/product");
const Cart = require("../models/cart");

exports.getproduct = (req, res, next) => {
  // res.sendFile(path.join(rootDir, "views", "add-product.html"));
  res.render("admin/add-product", {
    pagetitle: "product-page",
    path: "/admin",
  });
};

// const product = [];
exports.postproduct = (req, res, next) => {
  const title = req.body.title.trim();
  if (title != "") {
    // product.push({ title: title });
    const product = new Product(
      req.body.title,
      req.body.price,
      req.body.detail,
      req.body.img,
    );
    product.save();
    // console.log(req.body);
    res.redirect("/");
  } else {
    res.redirect("/");
  }
};

exports.printproduct = (req, res, next) => {
  const products = Product.fetchAll();
  res.render("shop/shop", {
    prods: products,
    pagetitle: "Shop",
    path: "/shop",
  });
};

exports.notfound = (req, res, next) => {
  res
    .status(404)
    .render("error/404", { pagetitle: "page not found", path: "" });
};

exports.productDetail = (req, res, next) => {
  console.log("page reached");
  const products = Product.fetchAll();
  const productId = req.params.productId;

  const product = products.find((p) => p.id === productId);

  res.render("shop/detail", {
    prods: product,
    pagetitle: "product-detail",
    path: "/shop",
  });
};

exports.cart = (req, res, next) => {
  const products = Cart.fetchAll();
  res.render("shop/cart", {
    prods: products,
    pagetitle: "Cart",
    path: "/cart",
  });
};

exports.postCart = (req, res, next) => {
  console.log(req.body);

  const cart = new Cart(
    req.body.productId,
    req.body.title,
    req.body.price,
    req.body.detail,
  );
  cart.save();

  res.redirect("/");
};

exports.deleteCartItem = (req, res, next) => {
  Cart.deleteById(req.body.productId);

  res.redirect("/admin/cart");
};

exports.checkout = (req, res, next) => {
  const products = Cart.fetchAll();

  let totalAmount = 0;

  products.forEach((product) => {
    totalAmount += product.quantity * Number(product.price);
  });

  res.render("shop/checkout", {
    prods: products,
    totalAmount: totalAmount,
    pagetitle: "Checkout",
    path: "/checkout",
  });
};

exports.admin_edit_get = (req, res, next) => {
  const products = Product.fetchAll();
  res.render("admin/admin", {
    prods: products,
    pagetitle: "Admin-Page",
    path: "/admin/products",
  });
};
