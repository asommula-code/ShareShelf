
const Item = require("../models/Item");

// Create a new item
const createItem = async (req, res) => {
    try {
        const {
            title,
            description,
            category,
            condition,
            image,
            location
        } = req.body;

        if (!title || !description || !category || !condition || !location) {
            return res.status(400).json({
                message: "Please provide all required fields"
            });
        }

        const item = await Item.create({
            title,
            description,
            category,
            condition,
            image,
            location,
            owner: req.user._id
        });

        res.status(201).json({
            message: "Item added successfully",
            item
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to add item",
            error: error.message
        });
    }
};

// Get all available items
const getItems = async (req, res) => {
    try {
        const { search, category, location } = req.query;

        const filter = { isAvailable: true };

        if (search) {
            filter.$or = [
                { title: { $regex: search, $options: "i" } },
                { description: { $regex: search, $options: "i" } }
            ];
        }

        if (category) {
            filter.category = category;
        }

        if (location) {
            filter.location = { $regex: location, $options: "i" };
        }

        const items = await Item.find(filter)
            .populate("owner", "name email location")
            .sort({ createdAt: -1 });

        res.status(200).json({
            count: items.length,
            items
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch items",
            error: error.message
        });
    }
};

// Get a single item by ID
const getItemById = async (req, res) => {
    try {
        const item = await Item.findById(req.params.id)
            .populate("owner", "name email location");

        if (!item) {
            return res.status(404).json({
                message: "Item not found"
            });
        }

        res.status(200).json({
            item
        });
    } catch (error) {
        res.status(400).json({
            message: "Invalid item ID or unable to fetch item"
        });
    }
};

module.exports = {
    createItem,
    getItems,
    getItemById
};
