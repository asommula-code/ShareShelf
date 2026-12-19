
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ArrowLeft, Leaf, MapPin, Package, Sparkles } from "lucide-react";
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
            <header className="creation-nav">
                <Link to="/" className="creation-brand" aria-label="ShareShelf home">
                    <img src="/shareshelf-logo.svg" alt="ShareShelf" />
                </Link>
                <Link to="/" className="back-link">
                    <ArrowLeft size={16} /> Back to the shelf
                </Link>
            </header>

            <main className="add-item-container">
                <div className="add-item-heading">
                    <span className="add-item-eyebrow"><Leaf size={14} /> GOOD THINGS, PASSED ALONG</span>
                    <h1>Give something<br /><em>a second story.</em></h1>
                    <p>List a useful thing and let someone nearby make good use of it.</p>
                </div>

                <div className="add-item-layout">
                    <section className="add-item-card">
                        <div className="form-heading">
                            <span className="form-step">01 <span>—</span> YOUR ITEM</span>
                            <h2>Tell us about it</h2>
                            <p>A few details help the right neighbour find it.</p>
                        </div>

                        {error && <div className="error-message" role="alert">{error}</div>}

                        <form onSubmit={handleSubmit}>
                            <label htmlFor="item-title">Item name</label>
                            <input id="item-title" name="title" value={formData.title} onChange={handleChange} placeholder="e.g. A well-loved basketball" required />

                            <label htmlFor="item-description">Description</label>
                            <textarea id="item-description" name="description" value={formData.description} onChange={handleChange} placeholder="What should someone know before borrowing it?" rows="4" required />

                            <div className="add-item-fields">
                                <div>
                                    <label htmlFor="item-category">Category</label>
                                    <select id="item-category" name="category" value={formData.category} onChange={handleChange}>
                                        <option value="Books">Books</option>
                                        <option value="Electronics">Electronics</option>
                                        <option value="Sports">Sports</option>
                                        <option value="Tools">Tools</option>
                                        <option value="Household">Household</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                                <div>
                                    <label htmlFor="item-condition">Condition</label>
                                    <select id="item-condition" name="condition" value={formData.condition} onChange={handleChange}>
                                        <option value="New">New</option>
                                        <option value="Like New">Like New</option>
                                        <option value="Good">Good</option>
                                        <option value="Fair">Fair</option>
                                    </select>
                                </div>
                            </div>

                            <label htmlFor="item-image">Image URL <span className="optional-label">OPTIONAL</span></label>
                            <input id="item-image" name="image" type="url" value={formData.image} onChange={handleChange} placeholder="https://..." />

                            <label htmlFor="item-location">Pickup location</label>
                            <div className="location-input">
                                <MapPin size={17} />
                                <input id="item-location" name="location" value={formData.location} onChange={handleChange} placeholder="City or neighbourhood" required />
                            </div>

                            <button type="submit" disabled={loading}>
                                {loading ? "Adding your item..." : <><Sparkles size={17} /> Share this item</>}
                            </button>
                        </form>
                    </section>

                    <aside className="share-aside">
                        <span className="share-aside-icon"><Package size={28} strokeWidth={1.4} /></span>
                        <span className="share-aside-label">A SMALL ACT, A BIG DIFFERENCE</span>
                        <h2>Someone nearby<br />might need just<br /><em>this.</em></h2>
                        <p>Sharing keeps good things useful and brings neighbours a little closer.</p>
                        <div className="share-aside-rule" />
                        <span className="share-aside-foot">Thanks for passing it on.</span>
                    </aside>
                </div>
            </main>
        </div>
    );
}

export default AddItem;
