
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { useAuth } from "./context/auth";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import AddItem from "./pages/AddItem";
import ItemDetails from "./pages/ItemDetails";
import MyRequests from "./pages/MyRequests";

function ProtectedRoute({ children }) {
    const { user } = useAuth();

    return user ? children : <Navigate to="/login" replace />;
}

function AppRoutes() {
    const { user } = useAuth();

    return (
        <Routes>
            <Route
                path="/login"
                element={user ? <Navigate to="/" replace /> : <Login />}
            />

            <Route
                path="/register"
                element={user ? <Navigate to="/" replace /> : <Register />}
            />

            <Route
                path="/"
                element={
                    <ProtectedRoute>
                        <Home />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/add-item"
                element={
                    <ProtectedRoute>
                        <AddItem />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/items/:id"
                element={
                    <ProtectedRoute>
                        <ItemDetails />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/my-requests"
                element={
                    <ProtectedRoute>
                        <MyRequests />
                    </ProtectedRoute>
                }
            />
        </Routes>
    );
}

function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <AppRoutes />
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;
