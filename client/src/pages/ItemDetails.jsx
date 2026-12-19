
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, MapPin, Package } from "lucide-react";
import api from "../services/api";
import "./ItemDetails.css";

function ItemDetails() {
    const { id } = useParams();

    const [item, setItem] = useState(null);
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        const fetchItem = async () => {
            try {
                const response = await api.get(`/items/${id}`);
                setItem(response.data.item);
            } catch (err) {
                setError(
                    err.response?.data?.message || "Unable to load item."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchItem();
    }, [id]);

    const handleRequest = async (e) => {
        e.preventDefault();
        setMessage("");
        setError("");

        if (new Date(startDate) < new Date(new Date().toDateString())) {
            setError("Start date cannot be in the past.");
            return;
        }

        if (new Date(endDate) <= new Date(startDate)) {
            setError("End date must be after the start date.");
            return;
        }

        setSubmitting(true);

        try {
            const response = await api.post("/requests", {
                itemId: id,
                startDate,
                endDate
            });

            setMessage(
                response.data.message || "Borrowing request sent successfully!"
            );
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to send borrowing request."
            );
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return <div className="details-status">Loading item...</div>;
    }

    if (error && !item) {
        return <div className="details-status">{error}</div>;
    }

    if (!item) {
        return <div className="details-status">Item not found.</div>;
    }

    return (
        <div className="details-page">
            <div className="details-container">
                <Link to="/" className="back-link">
                    <ArrowLeft size={18} />
                    Back to home
                </Link>

                <div className="details-card">
                    <div className="details-image">
                        {item.image ? (
                            <img src={item.image} alt={item.title} />
                        ) : (
                            <Package size={90} strokeWidth={1} />
                        )}
                    </div>

                    <div className="details-content">
                        <span className="details-category">
                            {item.category}
                        </span>

                        <h1>{item.title}</h1>

                        <p className="details-description">
                            {item.description}
                        </p>

                        <div className="details-info">
                            <p>Condition: <strong>{item.condition}</strong></p>
                            <p>
                                <MapPin size={16} />
                                {item.location}
                            </p>
                            <p>
                                Owner: <strong>{item.owner?.name}</strong>
                            </p>
                        </div>

                        <div className="request-section">
                            <h2>Request to borrow</h2>
                            <p>Select the dates you need this item.</p>

                            {message && (
                                <div className="success-message">
                                    {message}
                                </div>
                            )}

                            {error && (
                                <div className="error-message">{error}</div>
                            )}

                            <form onSubmit={handleRequest}>
                                <label>Start date</label>
                                <input
                                    type="date"
                                    value={startDate}
                                    min={new Date().toLocaleDateString("en-CA")}
                                    onChange={(e) => setStartDate(e.target.value)}
                                    required
                                />

                                <label>End date</label>
                                <input
                                    type="date"
                                    value={endDate}
                                    min={startDate || new Date().toLocaleDateString("en-CA")}
                                    onChange={(e) => setEndDate(e.target.value)}
                                    required
                                />

                                <button
                                    type="submit"
                                    disabled={submitting}
                                >
                                    {submitting
                                        ? "Sending request..."
                                        : "Send Borrow Request"}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ItemDetails;
