const Product = require("../models/product");
const Cart = require("../models/cart");
const user = require("../models/user");
const db = require("../util/database");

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
      req.body.quantity,
    );
    product.save();
    // console.log(req.body);
    res.redirect("/");
  } else {
    res.redirect("/");
  }
};

exports.printproduct = (req, res, next) => {
  Product.fetchAll()
    .then(([rows, fields]) => {
      res.render("shop/shop", {
        prods: rows,
        pagetitle: "Shop",
        path: "/shop",
      });
    })
    .catch((err) => {
      console.log(err);
    });
};

exports.notfound = (req, res, next) => {
  res
    .status(404)
    .render("error/404", { pagetitle: "page not found", path: "" });
};

exports.productDetail = (req, res, next) => {
  // const products = Product.fetchAll();
  const productId = req.params.productId;

  // const product = products.find((p) => p.id === productId);
  Product.find(productId)
    .then(([rows, fields]) => {
      res.render("shop/detail", {
        prods: rows[0],
        pagetitle: "product-detail",
        path: "/shop",
      });
    })
    .catch((err) => {
      console.log(err);
    });

  // res.render("shop/detail", {
  //   prods: product,
  //   pagetitle: "product-detail",
  //   path: "/shop",
  // });
};

exports.cart = (req, res, next) => {
  const products = Cart.fetchAll(req.session.userId)
    .then(([rows, fields]) => {
      res.render("shop/cart", {
        prods: rows,
        pagetitle: "Cart",
        path: "/cart",
      });
    })
    .catch((err) => {
      console.log(err);
    });
};

exports.postCart = (req, res, next) => {
  const id = req.body.productId;
  const ID = req.session.userId;
  Product.Quantity(id).then(([rows, fields]) => {
    if (rows[0].quantity > 0) {
      Cart.find(id, ID)
        .then(([rows, fields]) => {
          if (rows.length > 0) {
            Cart.update(id, ID);
          } else {
            const cart = new Cart(id, req.session.userId);
            cart.save();
          }
        })
        .catch((err) => {
          console.log(err);
        });

      res.redirect("/");
    } else {
      res.render("shop/shop", {
        prods: rows,
        pagetitle: "Shop",
        path: "/shop",
        Value: "cart",
      });
    }
  });
};

exports.deleteCartItem = (req, res, next) => {
  const id = req.body.productId;
  const ID = req.session.userId;
  Cart.find(id, ID)
    .then(([rows, fields]) => {
      if (rows[0].quantity > 1) {
        Cart.decrement(id, ID);
      } else {
        Cart.deleteById(id, ID);
      }
    })
    .catch((err) => {
      console.log(err);
    });

  res.redirect("/admin/cart");
};

exports.checkout = (req, res, next) => {
  let totalAmount = 0;
  // console.log();
  const products = Cart.fetchAll(req.session.userId)
    .then(([rows, field]) => {
      rows.forEach((product) => {
        totalAmount += product.quantity * Number(product.price);
      });
      res.render("shop/checkout", {
        prods: rows,
        totalAmount: totalAmount,
        pagetitle: "Checkout",
        path: "/checkout",
      });
    })
    .catch((err) => {
      console.log(err);
    });
};

exports.admin_page = (req, res, next) => {
  Product.fetchAll()
    .then(([rows, fields]) => {
      res.render("admin/admin", {
        prods: rows,
        pagetitle: "Admin-Page",
        path: "/admin/products",
      });
    })
    .catch((err) => {
      console.log(err);
    });
};

exports.admin_delete = (req, res, next) => {
  Product.deleteById(req.body.productId);
  res.redirect("/admin/admin");
};

exports.admin_edit = (req, res, next) => {
  Product.find(req.body.productId)
    .then(([rows, fields]) => {
      res.render("admin/edit", {
        product: rows[0],
        pagetitle: "product-edit",
        path: "/admin",
      });
    })
    .catch((err) => {
      console.log(err);
    });
};
exports.admin_edit_post = (req, res, next) => {
  Product.update(req.body);
  res.redirect("/admin/admin");
};
exports.admin_add = (req, res, next) => {
  Product.add(req.body.id, req.body.quantity);
  res.redirect("/admin/admin");
};
