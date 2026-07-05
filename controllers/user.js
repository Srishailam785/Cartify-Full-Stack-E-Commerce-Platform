const Product = require("../models/product");
const Cart = require("../models/cart");
const user = require("../models/user");
const db = require("../util/database");
const bcrypt = require("bcryptjs");

async function hashedpassword(password) {
  const saltRounds = 10;
  try {
    const hashedpassword = await bcrypt.hash(password, saltRounds);
    return hashedpassword;
  } catch (err) {
    console.log(err);
  }
}

async function loginUser(password, hashedpassword) {
  try {
    const isMatch = await bcrypt.compare(password, hashedpassword);

    if (isMatch) {
      return "yes";
    } else {
      return "no";
    }

    return ans;
  } catch (error) {
    console.error("Error comparing passwords:", error);
    throw error;
  }
}

exports.getlogin = (req, res, next) => {
  res.render("users/login", {
    pagetitle: "login-page",
    path: "/login",
    result: "Yes",
  });
};

exports.getsignup = (req, res, next) => {
  res.render("users/signup", {
    pagetitle: "signup-page",
    path: "/signup",
  });
};
exports.postlogin = async (req, res, next) => {
  const [rows, fields] = await user.check(req.body.Email);
  if (rows.length > 0) {
    const ans = await loginUser(req.body.password, rows[0].password);
    if (ans == "yes") {
      req.session.isloggedin = "true";
      req.session.userId = rows[0].id;
      console.log(req.session);
      res.redirect("./");
    } else {
      res.render("users/login", {
        pagetitle: "login-page",
        path: "/login",
        result: "No",
      });
    }
  } else {
    res.render("users/login", {
      pagetitle: "login-page",
      path: "/login",
      result: "No",
    });
  }
};

exports.postsignup = async (req, res, next) => {
  const password = await hashedpassword(req.body.password);

  const [rows, fields] = await user.check(req.body.Email);

  if (rows.length > 0) {
    res.redirect("/signup");
  } else {
    const User = new user(req.body.Name, req.body.Email, password);
    await User.save();
    const [row, field] = await user.check(req.body.Email);

    req.session.userId = row[0].id;
    req.session.isloggedin = "true";

    res.redirect("./");
  }
};

exports.orderpage = async (req, res, next) => {
  const User = req.session.userId;
  console.log(req.body);
  const [rows, fields] = await user.order(
    req.session.userId,
    req.body.total_price,
  );

  const [result] = await user.order(req.session.userId, req.body.total_price);
  const orderId = result.insertId;
  const [cartitems] = await Cart.fetchAll(req.session.userId);
  // console.log(cartitems);
  // const [orderid] = await user.find(req.session.userId);
  for (const item of cartitems) {
    await user.orderitem(item, orderId);
  }
  await Cart.clear(req.session.userId);
  const [orders] = await user.fetchOrders(req.session.userId);

  for (const order of orders) {
    const [items] = await user.fetchOrderItems(order.id);

    order.items = items;
  }

  res.render("users/order", {
    orders: orders,
    pagetitle: "Orders",
    path: "/orders",
  });
  // res.redirect("/checkout");
};

exports.getorderpage = async (req, res, next) => {
  const User = req.session.userId;
  console.log(req.body);
  const [rows, fields] = await user.order(req.session.userId, 100);

  const [result] = await user.order(req.session.userId, 100);
  const orderId = result.insertId;
  const [cartitems] = await Cart.fetchAll(req.session.userId);
  // console.log(cartitems);
  // const [orderid] = await user.find(req.session.userId);
  for (const item of cartitems) {
    await user.orderitem(item, orderId);
  }
  await Cart.clear(req.session.userId);
  const [orders] = await user.fetchOrders(req.session.userId);

  for (const order of orders) {
    const [items] = await user.fetchOrderItems(order.id);

    order.items = items;
  }

  res.render("users/order", {
    orders: orders,
    pagetitle: "Orders",
    path: "/orders",
  });
};
