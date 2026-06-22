const fs = require("fs");

const path = require("path");
const root = require("../util/path");
const { json } = require("body-parser");
module.exports = class Product {
  constructor(t, price, detail, img) {
    this.id = Math.random().toString();
    this.title = t;
    this.price = price;
    this.detail = detail;
    this.img = img;
  }
  save() {
    const folder = path.join(root, "data");

    //crate folder if it didnt exist
    if (!fs.existsSync(folder)) {
      fs.mkdirSync(folder);
    }

    //crate a path to file
    const p = path.join(folder, "product.json");
    fs.readFile(p, (err, filecontent) => {
      let products = [];
      if (!err) {
        products = JSON.parse(filecontent.toString());
      }
      products.push(this);
      fs.writeFile(p, JSON.stringify(products), (err) => {
        if (err) {
          console.log(err);
        }
      });
    });
  }

  static fetchAll() {
    const p = path.join(root, "data", "product.json");

    try {
      const filecontent = fs.readFileSync(p);
      return JSON.parse(filecontent);
    } catch (err) {
      return [];
    }
  }
};
