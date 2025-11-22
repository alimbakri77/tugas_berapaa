const { Item } = require("../models");

// CREATE ITEM
exports.createItem = async (req, res) => {
    try {
        const { name, description, price } = req.body;

        if (!name || !price) {
            return res.status(400).json({ message: "Nama dan harga wajib diisi" });
        }

        const item = await Item.create({
            name,
            description,
            price
        });

        res.status(201).json({
            message: "Item berhasil dibuat",
            data: item
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// GET ALL ITEMS
exports.getItems = async (req, res) => {
    try {
        const items = await Item.findAll();

        res.status(200).json(items);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// GET ITEM BY ID
exports.getItemById = async (req, res) => {
    try {
        const { id } = req.params;

        const item = await Item.findByPk(id);

        if (!item) {
            return res.status(404).json({ message: "Item tidak ditemukan" });
        }

        res.status(200).json(item);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// UPDATE ITEM
exports.updateItem = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description, price } = req.body;

        const item = await Item.findByPk(id);

        if (!item) {
            return res.status(404).json({ message: "Item tidak ditemukan" });
        }

        item.name = name || item.name;
        item.description = description || item.description;
        item.price = price || item.price;

        await item.save();

        res.status(200).json({
            message: "Item berhasil diperbarui",
            data: item
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// DELETE ITEM
exports.deleteItem = async (req, res) => {
    try {
        const { id } = req.params;

        const item = await Item.findByPk(id);

        if (!item) {
            return res.status(404).json({ message: "Item tidak ditemukan" });
        }

        await item.destroy();

        res.status(200).json({ message: "Item berhasil dihapus" });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
