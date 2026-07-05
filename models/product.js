const fs = require("fs");

const db = require("../util/database");

const path = require("path");
const root = require("../util/path");
const { json } = require("body-parser");
module.exports = class Product {
  constructor(t, price, detail, img, quantity) {
    this.title = t;
    this.price = price;
    this.detail = detail;
    this.img = img;
    this.quantity = quantity;
  }
  save() {
    // // const folder = path.join(root, "data");

    // //crate folder if it didnt exist
    // if (!fs.existsSync(folder)) {
    //   fs.mkdirSync(folder);
    // }

    // //crate a path to file
    // const p = path.join(folder, "product.json");
    // fs.readFile(p, (err, filecontent) => {
    //   let products = [];
    //   if (!err) {
    //     products = JSON.parse(filecontent.toString());
    //   }
    //   products.push(this);
    //   fs.writeFile(p, JSON.stringify(products), (err) => {
    //     if (err) {
    //       console.log(err);
    //     }
    //   });
    // });

    return db.execute(
      "INSERT INTO products(title,price,detail,img,quantity)VALUES(?,?,?,?,?)",
      [this.title, this.price, this.detail, this.img, this.quantity],
    );
  }

  static fetchAll() {
    // const p = path.join(root, "data", "product.json");

    // try {
    //   const filecontent = fs.readFileSync(p);
    //   return JSON.parse(filecontent);
    // } catch (err) {
    //   return [];
    // }
    return db.execute("select*from products");
  }

  static find(productId) {
    return db.execute("select * from products p where p.id = ? ", [productId]);
  }
  static Quantity(id) {
    return db.execute("select quantity from products");
  }
  static decrement(id) {
    return db.execute("update products set quantity=quantity-1 where id=?", [
      id,
    ]);
  }

  static update(product) {
    return db.execute(
      "UPDATE products SET title=?, detail=?, img=?, price=?, quantity=? WHERE id=?",
      [
        product.title,
        product.detail,
        product.img,
        product.price,
        product.quantity,
        product.id,
      ],
    );
  }

  static add(id) {
    return db.execute("update products set quantity=quantity+1 where id=?", [
      id,
    ]);
  }

  static deleteById(productId) {
    // const p = path.join(root, "data", "product.json");

    // try {
    //   const filecontent = fs.readFileSync(p);
    //   let products = JSON.parse(filecontent);

    //   const product = products.find((p) => p.id === productId);

    //   if (!product) {
    //     return;
    //   }

    //   products = products.filter((p) => p.id !== productId);

    //   fs.writeFileSync(p, JSON.stringify(products));
    // } catch (err) {
    //   console.log(err);
    // }
    return db.execute("delete from products p where p.id = ? ", [productId]);
  }
};
