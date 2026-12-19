
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    Search,
    Plus,
    MapPin,
    LogOut,
    Package
} from "lucide-react";

import { useAuth } from "../context/auth";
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
                <Link to="/" className="brand" aria-label="ShareShelf home">
                    <img src="/shareshelf-logo.svg" alt="ShareShelf" />
                </Link>
                <nav className="nav-actions" aria-label="Main navigation">
                    <span className="welcome-user">Hello, {user?.name || "there"}</span>
                    <Link to="/my-requests" className="my-requests-link">My activity</Link>
                    <button className="logout-button" onClick={handleLogout}>
                        <LogOut size={16} />
                        <span>Log out</span>
                    </button>
                </nav>
            </header>
            <main className="home-container">
                <section className="hero-section">
                    <div className="hero-copy">
                        <span className="hero-label">
                            YOUR NEIGHBOURHOOD, SHARED
                        </span>
                        <h1>
                            Share more,
                            <br />
                            <span>live lighter.</span>
                        </h1>
                        <p>
                            Good things are already close by. Find a useful
                            favourite, borrow what you need, and pass along
                            what you no longer use.
                        </p>
                        <div className="hero-location">
                            <MapPin size={17} />
                            <span>Sharing around {user?.location || "your community"}</span>
                        </div>
                    </div>
                    <div className="hero-art" aria-hidden="true">
                        <div className="hero-art-ring hero-art-ring-one" />
                        <div className="hero-art-ring hero-art-ring-two" />
                        <div className="hero-art-card">
                            <span className="hero-art-kicker">PASS IT ON</span>
                            <Package size={42} strokeWidth={1.35} />
                            <span className="hero-art-caption">Useful things.<br />Shared locally.</span>
                        </div>
                        <span className="hero-art-spark hero-art-spark-one">✳</span>
                        <span className="hero-art-spark hero-art-spark-two">✳</span>
                    </div>
                </section>
                <section className="browse-section">
                    <div className="section-heading">
                        <div>
                            <span className="section-kicker">THE COMMUNITY SHELF</span>
                            <h2>Find your next useful thing.</h2>
                            <p>Browse what people nearby are happy to share.</p>
                        </div>
                        <button className="add-item-button" onClick={() => navigate("/add-item")}>
                            <Plus size={18} />
                            <span>List an item</span>
                        </button>
                    </div>
                    <div className="filter-bar">
                        <div className="search-box">
                            <Search size={19} />
                            <input
                                type="text"
                                aria-label="Search shared items"
                                placeholder="Search for books, tools, a little inspiration..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                        <select aria-label="Filter by category" value={category} onChange={(e) => setCategory(e.target.value)}>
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
                        <h3>Available to borrow</h3>
                        <span>{items.length} {items.length === 1 ? "item" : "items"}</span>
                    </div>
                    {loading && (
                        <div className="status-message" role="status">
                            <span className="loading-dot" />
                            Gathering the good stuff...
                        </div>
                    )}
                    {!loading && error && (
                        <p className="status-message error-text" role="alert">{error}</p>
                    )}
                    {!loading && !error && items.length === 0 && (
                        <div className="empty-state">
                            <span className="empty-icon"><Package size={30} strokeWidth={1.5} /></span>
                            <span className="section-kicker">A SHELF WAITING TO GROW</span>
                            <h3>Nothing on this shelf just yet.</h3>
                            <p>
                                Try a different search, or add the first useful thing for your neighbours.
                            </p>
                            <button className="empty-cta" onClick={() => navigate("/add-item")}>
                                <Plus size={17} /> Share an item
                            </button>
                        </div>
                    )}
                    {!loading && !error && items.length > 0 && (
                        <div className="items-grid">
                            {items.map((item, index) => (
                                <Link
                                    to={`/items/${item._id}`}
                                    className="item-card-link"
                                    key={item._id}
                                >
                                    <article className={`item-card item-card-tone-${index % 3}`}>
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
                                            <span className="item-image-mark" aria-hidden="true">S</span>
                                        </div>
                                        <div className="item-details">
                                            <div className="item-card-heading">
                                                <h3>{item.title}</h3>
                                                <span className="item-condition">{item.condition}</span>
                                            </div>
                                            <p className="item-description">
                                                {item.description}
                                            </p>
                                            <div className="item-meta">
                                                <span>
                                                    <MapPin size={14} />
                                                    {item.location}
                                                </span>
                                            </div>
                                            <div className="owner-info">
                                                <span className="owner-avatar" aria-hidden="true">
                                                    {(item.owner?.name || "C").slice(0, 1).toUpperCase()}
                                                </span>
                                                <span>Shared by <strong>{item.owner?.name || "Community member"}</strong></span>
                                                <span className="owner-arrow" aria-hidden="true">↗</span>
                                            </div>
                                        </div>
                                    </article>
                                </Link>
                            ))}
                        </div>
                    )}
                </section>
            </main>
            <footer className="home-footer">
                <img src="/shareshelf-logo.svg" alt="ShareShelf" />
                <span>Good things, passed along.</span>
            </footer>
        </div>
    );
}

export default Home;
