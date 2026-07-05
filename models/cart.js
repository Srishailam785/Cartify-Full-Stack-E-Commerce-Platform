const fs = require("fs");
const db = require("../util/database");

const path = require("path");
const root = require("../util/path");
const { json } = require("body-parser");
const { log } = require("console");
module.exports = class Cart {
  constructor(product_id, user_id, quantity = 1) {
    this.user_id = user_id;
    this.quantity = quantity;
    this.product_id = product_id;
  }

  save() {
    // const folder = path.join(root, "data");

    // //crate folder if it didnt exist
    // if (!fs.existsSync(folder)) {
    //   fs.mkdirSync(folder);
    // }

    // //crate a path to file
    // const p = path.join(folder, "cart.json");
    // fs.readFile(p, (err, filecontent) => {
    //   let products = [];
    //   if (!err) {
    //     products = JSON.parse(filecontent.toString());
    //   }

    //   // products.push(this);
    //   const existingProduct = products.find(
    //     (product) => product.id === this.id,
    //   );

    //   if (existingProduct) {
    //     existingProduct.quantity++;
    //   } else {
    //     products.push(this);
    //   }

    //   fs.writeFile(p, JSON.stringify(products), (err) => {
    //     if (err) {
    //       console.log(err);
    //     }
    //   });
    // });

    return db.execute(
      "INSERT INTO cart(user_id, product_id, quantity) VALUES (?, ?, ?)",
      [this.user_id, this.product_id, this.quantity],
    );
  }
  static find(id, ID) {
    return db.execute("select * from cart where product_id=? and user_id=?", [
      id,
      ID,
    ]);
  }
  static update(id, ID) {
    return db.execute(
      "update cart set quantity=quantity+1 where product_id=? and user_id=?",
      [id, ID],
    );
  }

  static fetchAll(id) {
    // const p = path.join(root, "data", "cart.json");

    // try {
    //   const filecontent = fs.readFileSync(p);
    //   return JSON.parse(filecontent);
    // } catch (err) {
    //   return [];
    // }
    // console.log(req.session);
    return db.execute(
      "select p.id,p.title,p.img,p.price,p.detail,c.quantity from products p join cart c on p.id=c.product_id where c.user_id=?",
      [id],
    );
  }
  static decrement(id, ID) {
    return db.execute(
      "update cart set quantity=quantity-1 where product_id=? and user_id=?",
      [id, ID],
    );
  }
  static deleteById(productId, id) {
    // const p = path.join(root, "data", "cart.json");

    // try {
    //   const filecontent = fs.readFileSync(p);
    //   let products = JSON.parse(filecontent);

    //   const product = products.find((p) => p.id === productId);

    //   if (!product) {
    //     return;
    //   }

    //   product.quantity--;

    //   if (product.quantity <= 0) {
    //     products = products.filter((p) => p.id !== productId);
    //   }

    //   fs.writeFileSync(p, JSON.stringify(products));
    // } catch (err) {
    //   console.log(err);
    // }

    db.execute("delete from cart where product_id = ? and user_id=? ", [
      productId,
      id,
    ]);
  }
  static clear(userId) {
    return db.execute("DELETE FROM cart WHERE user_id = ?", [userId]);
  }
};
