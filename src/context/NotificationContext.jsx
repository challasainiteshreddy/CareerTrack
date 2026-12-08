import {
    createContext,
    useContext,
    useState,
    useEffect
} from "react";
import { useAuth } from "./AuthContext";
const NotificationContext = createContext(null);
const API_URL = "https://careertrack-yjhv.onrender.com/api/notifications";
export function NotificationProvider({ children }) {
    const [notifications, setNotifications] = useState([]);
    const { token, isLoggedIn } = useAuth();
    const fetchNotifications = async () => {
        const authToken = token || localStorage.getItem("token");
        if (!authToken) return;
        try {
            const response = await fetch(API_URL, {
                headers: {
                    Authorization: `Bearer ${authToken}`
                }
            });
            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Failed to load notifications"
                );
            }
            setNotifications(
                data.notifications.map((item) => ({
                    id: item.notification_id,
                    message: item.message,
                    type: item.type,
                    link: item.link,
                    read: item.is_read,
                    createdAt: item.created_at
                }))
            );
        } catch (error) {
            console.error("Fetch notifications error:", error);
        }
    };
    useEffect(() => {
        if (isLoggedIn && token) {
            fetchNotifications();
        } else {
            setNotifications([]);
        }
    }, [isLoggedIn, token]);
    const addNotification = async (
        message,
        type = "info",
        link = null
    ) => {
        const authToken = token || localStorage.getItem("token");
        if (!authToken) return;
        try {
            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${authToken}`
                },
                body: JSON.stringify({ message, type, link })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Failed to create notification"
                );
            }

            const item = data.notification;

            setNotifications((prev) => [
                {
                    id: item.notification_id,
                    message: item.message,
                    type: item.type,
                    link: item.link,
                    read: item.is_read,
                    createdAt: item.created_at
                },
                ...prev
            ]);
        } catch (error) {
            console.error("Create notification error:", error);
        }
    };
    const markAsRead = async (id) => {
        const authToken = token || localStorage.getItem("token");
        if (!authToken) return;
        try {
            const response = await fetch(`${API_URL}/${id}/read`, {
                method: "PATCH",
                headers: {
                    Authorization: `Bearer ${authToken}`
                }
            });

            if (!response.ok) {
                throw new Error("Failed to mark notification as read");
            }

            setNotifications((prev) =>
                prev.map((notification) =>
                    notification.id === id
                        ? { ...notification, read: true }
                        : notification
                )
            );
        } catch (error) {
            console.error("Mark notification as read error:", error);
        }
    };
    const clearNotifications = async () => {
        const authToken = token || localStorage.getItem("token");

        if (!authToken) return;

        try {
            const response = await fetch(API_URL, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${authToken}`
                }
            });

            if (!response.ok) {
                throw new Error("Failed to delete notifications");
            }

            setNotifications([]);
        } catch (error) {
            console.error("Delete notifications error:", error);
        }
    };
    const unreadCount = notifications.filter(
        (notification) => !notification.read
    ).length;
    return (
        <NotificationContext.Provider
            value={{
                notifications,
                addNotification,
                markAsRead,
                clearNotifications,
                unreadCount
            }}
        >
            {children}
        </NotificationContext.Provider>
    );
}

export function useNotifications() {
    const context = useContext(NotificationContext);

    if (!context) {
        throw new Error(
            "useNotifications must be used inside NotificationProvider"
        );
    }

    return context;
}
