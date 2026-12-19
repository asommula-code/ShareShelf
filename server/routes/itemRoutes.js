
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    createItem,
    getItems,
    getItemById
} = require("../controllers/itemController");

router.post("/", protect, createItem);
router.get("/", getItems);
router.get("/:id", getItemById);

module.exports = router;
