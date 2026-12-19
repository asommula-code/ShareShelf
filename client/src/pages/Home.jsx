
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    Search,
    Plus,
    MapPin,
    LogOut,
    Package
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import "./Home.css";

function Home() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const [items, setItems] = useState([]);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchItems = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await api.get("/items", {
                    params: {
                        search,
                        category
                    }
                });

                setItems(response.data.items || []);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load items."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchItems();
    }, [search, category]);

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <div className="home-page">

            <header className="navbar">

                <Link to="/" className="brand">
                    <Package size={27} />
                    <span>ShareShelf</span>
                </Link>

                <div className="nav-actions">

                    <span className="welcome-user">
                        Hi, {user?.name || "User"}
                    </span>

                    <Link
                        to="/my-requests"
                        className="my-requests-link"
                    >
                        My Requests
                    </Link>

                    <button
                        className="logout-button"
                        onClick={handleLogout}
                    >
                        <LogOut size={17} />
                        Logout
                    </button>

                </div>

            </header>

            <main className="home-container">

                <section className="hero-section">

                    <div>

                        <span className="hero-label">
                            COMMUNITY RESOURCE SHARING
                        </span>

                        <h1>
                            Share more.
                            <br />
                            <span>Own less.</span>
                        </h1>

                        <p>
                            Discover useful things shared by people in your
                            community. Borrow what you need and share what
                            you don't.
                        </p>

                        <div className="hero-location">
                            <MapPin size={17} />
                            {user?.location || "Your Community"}
                        </div>

                    </div>

                    <div className="hero-decoration">
                        <Package size={100} strokeWidth={1} />
                        <span>Better together.</span>
                    </div>

                </section>

                <section className="browse-section">

                    <div className="section-heading">

                        <div>
                            <h2>Explore resources</h2>
                            <p>Find something useful near you.</p>
                        </div>

                        <button
                            className="add-item-button"
                            onClick={() => navigate("/add-item")}
                        >
                            <Plus size={18} />
                            Share an item
                        </button>

                    </div>

                    <div className="filter-bar">

                        <div className="search-box">
                            <Search size={19} />

                            <input
                                type="text"
                                placeholder="Search books, sports gear, electronics..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>

                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                        >
                            <option value="">All categories</option>
                            <option value="Books">Books</option>
                            <option value="Electronics">Electronics</option>
                            <option value="Sports">Sports</option>
                            <option value="Tools">Tools</option>
                            <option value="Household">Household</option>
                            <option value="Other">Other</option>
                        </select>

                    </div>

                    <div className="items-heading">
                        <h3>Available items</h3>
                        <span>{items.length} items found</span>
                    </div>

                    {loading && (
                        <p className="status-message">
                            Loading resources...
                        </p>
                    )}

                    {!loading && error && (
                        <p className="status-message error-text">
                            {error}
                        </p>
                    )}

                    {!loading && !error && items.length === 0 && (
                        <div className="empty-state">
                            <Package size={42} />

                            <h3>No items found</h3>

                            <p>
                                Try another search or be the first to share
                                something with your community.
                            </p>
                        </div>
                    )}

                    {!loading && !error && items.length > 0 && (

                        <div className="items-grid">

                            {items.map((item) => (

                                <Link
                                    to={`/items/${item._id}`}
                                    className="item-card-link"
                                    key={item._id}
                                >

                                    <article className="item-card">

                                        <div className="item-image">

                                            {item.image ? (
                                                <img
                                                    src={item.image}
                                                    alt={item.title}
                                                />
                                            ) : (
                                                <Package
                                                    size={48}
                                                    strokeWidth={1.2}
                                                />
                                            )}

                                            <span className="category-tag">
                                                {item.category}
                                            </span>

                                        </div>

                                        <div className="item-details">

                                            <h3>{item.title}</h3>

                                            <p className="item-description">
                                                {item.description}
                                            </p>

                                            <div className="item-meta">

                                                <span>
                                                    Condition: {item.condition}
                                                </span>

                                                <span>
                                                    <MapPin size={14} />
                                                    {item.location}
                                                </span>

                                            </div>

                                            <div className="owner-info">
                                                Shared by{" "}
                                                <strong>
                                                    {item.owner?.name ||
                                                        "Community member"}
                                                </strong>
                                            </div>

                                        </div>

                                    </article>

                                </Link>

                            ))}

                        </div>

                    )}

                </section>

            </main>

        </div>
    );
}

export default Home;
