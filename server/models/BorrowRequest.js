
const mongoose = require("mongoose");

const borrowRequestSchema = new mongoose.Schema(
    {
        item: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Item",
            required: true
        },
        borrower: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        startDate: {
            type: Date,
            required: true
        },
        endDate: {
            type: Date,
            required: true
        },
        status: {
            type: String,
            enum: [
                "Pending",
                "Approved",
                "Rejected",
                "Borrowed",
                "Returned",
                "Cancelled"
            ],
            default: "Pending"
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model(
    "BorrowRequest",
    borrowRequestSchema
);
