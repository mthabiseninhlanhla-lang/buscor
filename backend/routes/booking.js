const express = require("express");
const db = require("../db");

const router = express.Router();

// BOOK + PAYMENT
router.post("/book", (req, res) => {
  const {
    userId,
    destination,
    price,
    travelDate,
    travelTime,
    paymentMethod,
  } = req.body;

  const sql = `
    INSERT INTO bookings
    (user_id, destination, price, travel_date, travel_time, payment_method)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [userId, destination, price, travelDate, travelTime, paymentMethod],
    () => {
      res.json({ message: "Payment successful" });
    }
  );
});

module.exports = router;
