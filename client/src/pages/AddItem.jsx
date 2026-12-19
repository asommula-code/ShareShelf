
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import api from "../services/api";
import "./AddItem.css";

function AddItem() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        category: "Books",
        condition: "Good",
        image: "",
        location: ""
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            await api.post("/items", formData);
            navigate("/");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to add item. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="add-item-page">
            <div className="add-item-container">
                <Link to="/" className="back-link">
                    <ArrowLeft size={18} />
                    Back to home
                </Link>

                <div className="add-item-card">
                    <h1>Share something useful</h1>
                    <p>
                        List an item and let someone in your community
                        make good use of it.
                    </p>

                    {error && (
                        <div className="error-message">{error}</div>
                    )}

                    <form onSubmit={handleSubmit}>
                        <label>Item name</label>
                        <input
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="e.g. Basketball"
                            required
                        />

                        <label>Description</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Describe your item..."
                            rows="4"
                            required
                        />

                        <label>Category</label>
                        <select
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                        >
                            <option value="Books">Books</option>
                            <option value="Electronics">Electronics</option>
                            <option value="Sports">Sports</option>
                            <option value="Tools">Tools</option>
                            <option value="Household">Household</option>
                            <option value="Other">Other</option>
                        </select>

                        <label>Item condition</label>
                        <select
                            name="condition"
                            value={formData.condition}
                            onChange={handleChange}
                        >
                            <option value="New">New</option>
                            <option value="Like New">Like New</option>
                            <option value="Good">Good</option>
                            <option value="Fair">Fair</option>
                        </select>

                        <label>Image URL (optional)</label>
                        <input
                            name="image"
                            type="url"
                            value={formData.image}
                            onChange={handleChange}
                            placeholder="Paste an image URL"
                        />

                        <label>Location</label>
                        <input
                            name="location"
                            value={formData.location}
                            onChange={handleChange}
                            placeholder="e.g. Hyderabad"
                            required
                        />

                        <button type="submit" disabled={loading}>
                            {loading ? "Adding item..." : "Share Item"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default AddItem;
