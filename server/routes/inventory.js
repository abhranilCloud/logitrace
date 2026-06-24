const express = require('express'); const db = require('../db'); const router = express.Router(); router.get('/', (req, res) => { const list = db.prepare('SELECT * FROM inventory ORDER BY item_name ASC').all(); res.json({ inventory: list }); }); module.exports = router;

// Stock update route

// Shipment status route

// Stock update route

// Shipment status route

// Location validation

// Sort SKU
