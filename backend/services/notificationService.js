const pool = require("../config/db");

const createNotification = async (
    userId,
    message,
    type = "info",
    link = null
) => {
    const result = await pool.query(
        `INSERT INTO notifications
         (user_id, message, type, link)
         VALUES ($1, $2, $3, $4)
         RETURNING *`,
        [userId, message, type, link]
    );

    return result.rows[0];
};
const getNotifications = async (userId) => {
    const result = await pool.query(
        `SELECT *
         FROM notifications
         WHERE user_id = $1
         ORDER BY created_at DESC`,
        [userId]
    );

    return result.rows;
};
const markNotificationAsRead = async (notificationId, userId) => {
    const result = await pool.query(
        `UPDATE notifications
         SET is_read = TRUE
         WHERE notification_id = $1 AND user_id = $2
         RETURNING *`,
        [notificationId, userId]
    );

    return result.rows[0];
};
const deleteAllNotifications = async (userId) => {
    await pool.query(
        `DELETE FROM notifications
         WHERE user_id = $1`,
        [userId]
    );
};

module.exports = {
    createNotification,
    getNotifications,
    markNotificationAsRead,
    deleteAllNotifications
};