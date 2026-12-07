import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { useNotifications } from "../context/NotificationContext";
import { createPortal } from "react-dom";

import {
    Bell,
    Moon,
    Sun,
    UserRound,
    LogOut,
    X,
    CheckCheck
} from "lucide-react";

function Navbar() {
    const { logout } = useAuth();
    const { theme, toggleTheme } = useTheme();
    const navigate = useNavigate();

    const [showNotifications, setShowNotifications] = useState(false);

    const {
        notifications,
        markAsRead,
        clearNotifications,
        unreadCount
    } = useNotifications();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    const handleNotificationClick = (notification) => {
        markAsRead(notification.id);
        setShowNotifications(false);

        if (notification.link) {
            navigate(notification.link);
        }
    };

    return (
        <header className="navbar">
            <h2>Career Track</h2>

            <div className="navbar-right">
                <div className="notification-container">
                    <button
                        className="icon-button"
                        onClick={() => setShowNotifications(!showNotifications)}
                        title="Notifications"
                        aria-label="Notifications"
                    >
                        <Bell size={20} />

                        {unreadCount > 0 && (
                            <span className="notification-badge">
                                {unreadCount}
                            </span>
                        )}
                    </button>

                    {showNotifications &&
                        createPortal(
                            <>
                                <div
                                    className="notification-overlay"
                                    onClick={() => setShowNotifications(false)}
                                />

                                <div className="notification-dropdown">
                                    <div className="notification-header">
                                        <h3>Notifications</h3>

                                        <button
                                            onClick={clearNotifications}
                                            title="Clear all notifications"
                                        >
                                            <X size={17} />
                                            Clear All
                                        </button>
                                    </div>

                                    {notifications.length === 0 ? (
                                        <p className="no-notifications">
                                            No notifications yet.
                                        </p>
                                    ) : (
                                        notifications.map((notification) => (
                                            <div
                                                className={`notification-item ${
                                                    notification.read ? "read" : "unread"
                                                }`}
                                                key={notification.id}
                                                onClick={() =>
                                                    handleNotificationClick(notification)
                                                }
                                            >
                                                <p>{notification.message}</p>

                                                <small>
                                                    {new Date(
                                                        notification.createdAt
                                                    ).toLocaleString()}
                                                </small>

                                                {notification.link && (
                                                    <small>Click to view</small>
                                                )}
                                            </div>
                                        ))
                                    )}
                                </div>
                            </>,
                            document.body
                        )}
                </div>

                <button
                    onClick={toggleTheme}
                    title="Switch theme"
                    className="theme-button"
                >
                    {theme === "light" ? (
                        <>
                            <Moon size={18} /> Dark
                        </>
                    ) : (
                        <>
                            <Sun size={18} /> Light
                        </>
                    )}
                </button>

                <button onClick={() => navigate("/profile")}>
                    <UserRound size={18} /> Profile
                </button>

                <button onClick={handleLogout}>
                    <LogOut size={18} /> Logout
                </button>
            </div>
        </header>
    );
}

export default Navbar;
