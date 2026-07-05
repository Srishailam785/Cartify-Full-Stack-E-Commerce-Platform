const db = require("../util/database");
const path = require("path");
const root = require("../util/path");
const { json } = require("body-parser");

module.exports = class user {
  constructor(name, email, password) {
    this.name = name;
    this.email = email;
    this.password = password;
  }
  save() {
    return db.execute(
      "INSERT INTO users (name,email,password) VALUES (?,?,?)",
      [this.name, this.email, this.password],
    );
  }
  static check(email) {
    return db.execute("select * from users where email=?", [email]);
  }

  static order(id, total) {
    return db.execute("insert into orders(user_id,total_price) values(?,?)", [
      id,
      total,
    ]);
  }

  // static find(id) {
  //   return db.execute("select id from orders where user_id=?", [id]);
  // }

  static orderitem(item, orderId) {
    return db.execute(
      "INSERT INTO order_items(order_id, product_id, quantity, price) VALUES (?,?,?,?)",
      [orderId, item.id, item.quantity, item.price],
    );
  }

  static fetchOrders(userId) {
    return db.execute(
      "SELECT * FROM orders WHERE user_id=? ORDER BY order_date DESC",
      [userId],
    );
  }
  static fetchOrderItems(orderId) {
    return db.execute(
      `SELECT
            oi.quantity,
            oi.price,
            p.title,
            p.img
        FROM order_items oi
        JOIN products p
        ON oi.product_id = p.id
        WHERE oi.order_id=?`,
      [orderId],
    );
  }
};
