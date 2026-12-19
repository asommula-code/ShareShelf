
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Package, Check, X, RefreshCw } from "lucide-react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import "./MyRequests.css";

function MyRequests() {
    const { user } = useAuth();

    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [updatingId, setUpdatingId] = useState("");

    const currentUserId = String(user?.id || user?._id || "");

    const fetchRequests = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/requests/my");
            setRequests(response.data.requests || []);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load requests."
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchRequests();
    }, [fetchRequests]);

    const updateRequest = async (requestId, action, value) => {
        try {
            setUpdatingId(requestId);
            setError("");

            if (action === "status") {
                await api.patch(`/requests/${requestId}/status`, {
                    status: value
                });
            } else {
                await api.patch(`/requests/${requestId}/${action}`);
            }

            await fetchRequests();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to update request."
            );
        } finally {
            setUpdatingId("");
        }
    };

    return (
        <div className="requests-page">
            <header className="requests-navbar">
                <Link to="/" className="requests-brand">
                    <Package size={25} />
                    ShareShelf
                </Link>

                <Link to="/" className="back-home-link">
                    <ArrowLeft size={17} />
                    Back to Home
                </Link>
            </header>

            <main className="requests-container">
                <div className="requests-heading">
                    <span className="requests-label">YOUR ACTIVITY</span>
                    <h1>My Requests</h1>
                    <p>
                        Track the items you want to borrow and manage requests
                        for items you have shared.
                    </p>
                </div>

                {error && <p className="request-error">{error}</p>}

                {loading ? (
                    <p className="request-message">
                        Loading your requests...
                    </p>
                ) : requests.length === 0 ? (
                    <div className="no-requests">
                        <Package size={45} />
                        <h2>No requests yet</h2>
                        <p>
                            When you request an item or someone requests one
                            of yours, it will appear here.
                        </p>
                        <Link to="/" className="browse-link">
                            Explore items
                        </Link>
                    </div>
                ) : (
                    <div className="requests-list">
                        {requests.map((request) => {
                            const ownerId = String(
                                request.owner?._id || request.owner || ""
                            );

                            const isOwner =
                                ownerId === currentUserId;

                            const isUpdating =
                                updatingId === request._id;

                            return (
                                <article
                                    className="request-card"
                                    key={request._id}
                                >
                                    <div className="request-card-top">
                                        <div>
                                            <span className="request-role">
                                                {isOwner
                                                    ? "REQUEST FOR YOUR ITEM"
                                                    : "YOUR BORROW REQUEST"}
                                            </span>

                                            <h2>
                                                {request.item?.title ||
                                                    "Item unavailable"}
                                            </h2>
                                        </div>

                                        <span
                                            className={`request-status ${request.status.toLowerCase()}`}
                                        >
                                            {request.status}
                                        </span>
                                    </div>

                                    <div className="request-info">
                                        <p>
                                            <strong>Borrower:</strong>{" "}
                                            {request.borrower?.name || "Unknown"}
                                        </p>

                                        <p>
                                            <strong>Owner:</strong>{" "}
                                            {request.owner?.name || "Unknown"}
                                        </p>

                                        <p>
                                            <strong>From:</strong>{" "}
                                            {new Date(
                                                request.startDate
                                            ).toLocaleDateString()}
                                        </p>

                                        <p>
                                            <strong>To:</strong>{" "}
                                            {new Date(
                                                request.endDate
                                            ).toLocaleDateString()}
                                        </p>
                                    </div>

                                    {isOwner &&
                                        request.status === "Pending" && (
                                            <div className="request-actions">
                                                <button
                                                    className="approve-button"
                                                    disabled={isUpdating}
                                                    onClick={() =>
                                                        updateRequest(
                                                            request._id,
                                                            "status",
                                                            "Approved"
                                                        )
                                                    }
                                                >
                                                    <Check size={16} />
                                                    Approve
                                                </button>

                                                <button
                                                    className="reject-button"
                                                    disabled={isUpdating}
                                                    onClick={() =>
                                                        updateRequest(
                                                            request._id,
                                                            "status",
                                                            "Rejected"
                                                        )
                                                    }
                                                >
                                                    <X size={16} />
                                                    Reject
                                                </button>
                                            </div>
                                        )}

                                    {isOwner &&
                                        request.status === "Approved" && (
                                            <button
                                                className="complete-button"
                                                disabled={isUpdating}
                                                onClick={() =>
                                                    updateRequest(
                                                        request._id,
                                                        "borrowed"
                                                    )
                                                }
                                            >
                                                <Package size={16} />
                                                Mark as Borrowed
                                            </button>
                                        )}

                                    {isOwner &&
                                        request.status === "Borrowed" && (
                                            <button
                                                className="complete-button"
                                                disabled={isUpdating}
                                                onClick={() =>
                                                    updateRequest(
                                                        request._id,
                                                        "returned"
                                                    )
                                                }
                                            >
                                                <RefreshCw size={16} />
                                                Mark as Returned
                                            </button>
                                        )}

                                    {isUpdating && (
                                        <p className="updating-message">
                                            Updating request...
                                        </p>
                                    )}
                                </article>
                            );
                        })}
                    </div>
                )}
            </main>
        </div>
    );
}

export default MyRequests;
