const express = require("express");
const router = express.Router();
const db = require("../config/db"); // this should point to your db.js

// GET all stores
router.get("/stores", async (req, res) => {
  try {
    const [stores] = await db.query("SELECT * FROM stores");
    res.json(stores);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching stores" });
  }
});

module.exports = router;
