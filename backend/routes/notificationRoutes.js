const express = require("express");
const router = express.Router();
const notificationController = require(
    "../controllers/notificationController"
);
const authenticateToken = require(
    "../middleware/authMiddleware"
);
router.use(authenticateToken);
router.get("/", notificationController.getNotifications);
router.post("/", notificationController.createNotification);
router.patch("/:id/read", notificationController.markAsRead);
router.delete("/", notificationController.deleteAllNotifications);
module.exports = router;