const express = require("express");
const router = express.Router();

const authenticateToken = require("../middleware/authMiddleware");

const {
    getProfile,
    updateProfile,
    changePassword
} = require("../controllers/profileController");

router.use(authenticateToken);

router.get("/", getProfile);
router.put("/", updateProfile);
router.put("/password", changePassword);
router.use(authenticateToken);
module.exports = router;
