const fs = require("fs");

const path = require("path");
const root = require("../util/path");
const { json } = require("body-parser");
module.exports = class Cart {
  constructor(id, title, price, detail) {
    this.id = id;
    this.title = title;
    this.quantity = 1;
    this.price = price;
    this.detail = detail;
  }
  save() {
    const folder = path.join(root, "data");

    //crate folder if it didnt exist
    if (!fs.existsSync(folder)) {
      fs.mkdirSync(folder);
    }

    //crate a path to file
    const p = path.join(folder, "cart.json");
    fs.readFile(p, (err, filecontent) => {
      let products = [];
      if (!err) {
        products = JSON.parse(filecontent.toString());
      }

      // products.push(this);
      const existingProduct = products.find(
        (product) => product.id === this.id,
      );

      if (existingProduct) {
        existingProduct.quantity++;
      } else {
        products.push(this);
      }

      fs.writeFile(p, JSON.stringify(products), (err) => {
        if (err) {
          console.log(err);
        }
      });
    });
  }

  static fetchAll() {
    const p = path.join(root, "data", "cart.json");

    try {
      const filecontent = fs.readFileSync(p);
      return JSON.parse(filecontent);
    } catch (err) {
      return [];
    }
  }
  static deleteById(productId) {
    const p = path.join(root, "data", "cart.json");

    try {
      const filecontent = fs.readFileSync(p);
      let products = JSON.parse(filecontent);

      const product = products.find((p) => p.id === productId);

      if (!product) {
        return;
      }

      product.quantity--;

      if (product.quantity <= 0) {
        products = products.filter((p) => p.id !== productId);
      }

      fs.writeFileSync(p, JSON.stringify(products));
    } catch (err) {
      console.log(err);
    }
  }
};
