const notificationService = require("../services/notificationService");
const getNotifications = async (req, res) => {
    try {
        const userId = req.user.user_id;
        const notifications =
            await notificationService.getNotifications(userId);
        res.status(200).json({
            success: true,
            notifications
        });

    } catch (error) {
        console.error("Get notifications error:", error);
        res.status(500).json({
            success: false,
            message: "Failed to fetch notifications"
        });
    }
};
const createNotification = async (req, res) => {
    try {
        const userId = req.user.user_id;
        const { message, type, link } = req.body;
        if (!message) {
            return res.status(400).json({
                success: false,
                message: "Notification message is required"
            });
        }
        const notification =
            await notificationService.createNotification(
                userId,
                message,
                type || "info",
                link || null
            );
        res.status(201).json({
            success: true,
            notification
        });
    } catch (error) {
        console.error("Create notification error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to create notification"
        });
    }
};
const markAsRead = async (req, res) => {
    try {
        const userId = req.user.user_id;
        const notificationId = req.params.id;
        const notification =
            await notificationService.markNotificationAsRead(
                notificationId,
                userId
            );

        if (!notification) {
            return res.status(404).json({
                success: false,
                message: "Notification not found"
            });
        }

        res.status(200).json({
            success: true,
            notification
        });

    } catch (error) {
        console.error("Mark notification error:", error);
        res.status(500).json({
            success: false,
            message: "Failed to mark notification as read"
        });
    }
};
const deleteAllNotifications = async (req, res) => {
    try {
        const userId = req.user.user_id;
        await notificationService.deleteAllNotifications(userId);
        res.status(200).json({
            success: true,
            message: "All notifications deleted"
        });
    } catch (error) {
        console.error("Delete notifications error:", error);
        res.status(500).json({
            success: false,
            message: "Failed to delete notifications"
        });
    }
};
module.exports = {
    getNotifications,
    createNotification,
    markAsRead,
    deleteAllNotifications
};