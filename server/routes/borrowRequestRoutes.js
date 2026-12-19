
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    createBorrowRequest,
    updateRequestStatus,
    getMyRequests,
    markAsBorrowed,
    markAsReturned
} = require("../controllers/borrowRequestController");

router.post("/", protect, createBorrowRequest);

router.get("/my", protect, getMyRequests);

router.patch("/:id/status", protect, updateRequestStatus);

router.patch("/:id/borrowed", protect, markAsBorrowed);

router.patch("/:id/returned", protect, markAsReturned);

module.exports = router;
