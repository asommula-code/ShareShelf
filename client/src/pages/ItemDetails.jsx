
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
        return (
            <div className="details-page">
                <header className="creation-nav">
                    <Link to="/" className="creation-brand" aria-label="ShareShelf home">
                        <img src="/shareshelf-logo.svg" alt="ShareShelf" />
                    </Link>
                </header>
                <div className="details-status">Finding this good thing...</div>
            </div>
        );
    }

    if (error && !item) {
        return (
            <div className="details-page">
                <header className="creation-nav">
                    <Link to="/" className="creation-brand" aria-label="ShareShelf home">
                        <img src="/shareshelf-logo.svg" alt="ShareShelf" />
                    </Link>
                </header>
                <div className="details-status" role="alert">{error}</div>
            </div>
        );
    }

    if (!item) {
        return (
            <div className="details-page">
                <header className="creation-nav">
                    <Link to="/" className="creation-brand" aria-label="ShareShelf home">
                        <img src="/shareshelf-logo.svg" alt="ShareShelf" />
                    </Link>
                </header>
                <div className="details-status">Item not found.</div>
            </div>
        );
    }

    return (
        <div className="details-page">
            <header className="creation-nav">
                <Link to="/" className="creation-brand" aria-label="ShareShelf home">
                    <img src="/shareshelf-logo.svg" alt="ShareShelf" />
                </Link>
                <Link to="/" className="back-link">
                    <ArrowLeft size={16} /> Back to the shelf
                </Link>
            </header>

            <main className="details-container">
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
                            <p><Package size={16} /> Condition: <strong>{item.condition}</strong></p>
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
                                <div className="success-message" role="status">
                                    {message}
                                </div>
                            )}

                            {error && (
                                <div className="error-message" role="alert">{error}</div>
                            )}

                            <form onSubmit={handleRequest}>
                                <label htmlFor="request-start-date">Start date</label>
                                <input
                                    id="request-start-date"
                                    type="date"
                                    value={startDate}
                                    min={new Date().toLocaleDateString("en-CA")}
                                    onChange={(e) => setStartDate(e.target.value)}
                                    required
                                />

                                <label htmlFor="request-end-date">End date</label>
                                <input
                                    id="request-end-date"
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
                                        ? "Sending your request..."
                                        : "Request to borrow"}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

export default ItemDetails;
