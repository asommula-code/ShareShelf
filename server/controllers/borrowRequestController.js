
const BorrowRequest = require("../models/BorrowRequest");
const Item = require("../models/Item");

// Create a borrowing request
const createBorrowRequest = async (req, res) => {
    try {
        const { itemId, startDate, endDate } = req.body;

        if (!itemId || !startDate || !endDate) {
            return res.status(400).json({
                message: "Item and borrowing dates are required"
            });
        }

        const start = new Date(startDate);
        const end = new Date(endDate);

        if (
            isNaN(start.getTime()) ||
            isNaN(end.getTime()) ||
            start >= end ||
            start < new Date(new Date().setHours(0, 0, 0, 0))
        ) {
            return res.status(400).json({
                message: "Please provide valid borrowing dates"
            });
        }

        const item = await Item.findById(itemId);

        if (!item) {
            return res.status(404).json({
                message: "Item not found"
            });
        }

        if (!item.isAvailable) {
            return res.status(400).json({
                message: "This item is currently unavailable"
            });
        }

        if (item.owner.toString() === req.user._id.toString()) {
            return res.status(400).json({
                message: "You cannot borrow your own item"
            });
        }

        const overlappingRequest = await BorrowRequest.findOne({
            item: itemId,
            status: { $in: ["Approved", "Borrowed"] },
            startDate: { $lt: end },
            endDate: { $gt: start }
        });

        if (overlappingRequest) {
            return res.status(409).json({
                message: "This item is already booked for those dates"
            });
        }

        const request = await BorrowRequest.create({
            item: itemId,
            borrower: req.user._id,
            owner: item.owner,
            startDate: start,
            endDate: end
        });

        res.status(201).json({
            message: "Borrowing request sent successfully",
            request
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to create borrowing request",
            error: error.message
        });
    }
};

// Approve or reject a borrowing request
const updateRequestStatus = async (req, res) => {
    try {
        const { status } = req.body;

        if (!["Approved", "Rejected"].includes(status)) {
            return res.status(400).json({
                message: "Status must be Approved or Rejected"
            });
        }

        const request = await BorrowRequest.findById(req.params.id);

        if (!request) {
            return res.status(404).json({
                message: "Borrowing request not found"
            });
        }

        if (request.owner.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: "Only the item owner can update this request"
            });
        }

        if (request.status !== "Pending") {
            return res.status(400).json({
                message: "Only pending requests can be updated"
            });
        }

        if (status === "Approved") {
            const overlappingRequest = await BorrowRequest.findOne({
                _id: { $ne: request._id },
                item: request.item,
                status: { $in: ["Approved", "Borrowed"] },
                startDate: { $lt: request.endDate },
                endDate: { $gt: request.startDate }
            });

            if (overlappingRequest) {
                return res.status(409).json({
                    message: "This item is already booked for those dates"
                });
            }
        }

        request.status = status;
        await request.save();

        res.status(200).json({
            message: `Request ${status.toLowerCase()} successfully`,
            request
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update request",
            error: error.message
        });
    }
};

// Get all requests belonging to the logged-in user
const getMyRequests = async (req, res) => {
    try {
        const requests = await BorrowRequest.find({
            $or: [
                { borrower: req.user._id },
                { owner: req.user._id }
            ]
        })
            .populate("item", "title category image")
            .populate("borrower", "name email location")
            .populate("owner", "name email location")
            .sort({ createdAt: -1 });

        res.status(200).json({
            count: requests.length,
            requests
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch borrowing requests",
            error: error.message
        });
    }
};

// Confirm item handover
const markAsBorrowed = async (req, res) => {
    try {
        const request = await BorrowRequest.findById(req.params.id);

        if (!request) {
            return res.status(404).json({
                message: "Borrowing request not found"
            });
        }

        if (request.owner.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: "Only the owner can confirm handover"
            });
        }

        if (request.status !== "Approved") {
            return res.status(400).json({
                message: "Only approved requests can be marked as borrowed"
            });
        }

        request.status = "Borrowed";
        await request.save();

        res.status(200).json({
            message: "Item handover confirmed",
            request
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to confirm handover",
            error: error.message
        });
    }
};

// Confirm item return
const markAsReturned = async (req, res) => {
    try {
        const request = await BorrowRequest.findById(req.params.id);

        if (!request) {
            return res.status(404).json({
                message: "Borrowing request not found"
            });
        }

        if (request.owner.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: "Only the owner can confirm return"
            });
        }

        if (request.status !== "Borrowed") {
            return res.status(400).json({
                message: "Only borrowed items can be marked as returned"
            });
        }

        request.status = "Returned";
        await request.save();

        res.status(200).json({
            message: "Item return confirmed",
            request
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to confirm return",
            error: error.message
        });
    }
};

module.exports = {
    createBorrowRequest,
    updateRequestStatus,
    getMyRequests,
    markAsBorrowed,
    markAsReturned
};
