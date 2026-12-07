const express = require("express");
const router = express.Router();

const authenticateToken = require("../middleware/authMiddleware");

const {
    getApplications,
    addApplication,
    getApplicationById,
    updateApplication,
    deleteApplication
} = require("../controllers/applicationController");

router.use(authenticateToken);

router.get("/", getApplications);
router.post("/", addApplication);
router.get("/:id", getApplicationById);
router.put("/:id", updateApplication);
router.delete("/:id", deleteApplication);
module.exports = router;
