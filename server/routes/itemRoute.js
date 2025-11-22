const express = require('express');
const router = express.Router();

const itemController = require('../controllers/itemController');
const auth = require('../middleware/auth'); // jika ingin proteksi

// CREATE
router.post('/', auth, itemController.createItem);

// READ ALL
router.get('/', auth, itemController.getItems);

// READ BY ID
router.get('/:id', auth, itemController.getItemById);

// UPDATE
router.put('/:id', auth, itemController.updateItem);

// DELETE
router.delete('/:id', auth, itemController.deleteItem);

module.exports = router;
