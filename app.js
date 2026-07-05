const path = require("path");

const express = require("express");
const bodyParser = require("body-parser");
const product = require("./controllers/products");
const session = require("express-session");
const app = express();
const db = require("./util/database");

app.use(
  session({
    secret: "mysecretkey",
    resave: false,
    saveUninitialized: false,
  }),
);

app.set("view engine", "ejs");
app.set("views", "views");

const adminData = require("./routes/admin");
const shopRoutes = require("./routes/shop");
const userroute = require("./routes/user");

app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, "public")));

app.use((req, res, next) => {
  if (typeof req.session.isloggedin === "undefined") {
    req.session.isloggedin = false;
  }

  res.locals.isLoggedIn = req.session.isloggedin;

  next();
});

app.use("/admin", adminData.routes);
app.use(shopRoutes);
app.use(userroute);
app.use(product.notfound);

app.listen(3000);
