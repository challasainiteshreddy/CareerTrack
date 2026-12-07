const express = require("express");
const router = express.Router();

const authenticateToken = require("../middleware/authMiddleware");

const {
    getInterviews,
    addInterview,
    editInterview,
    removeInterview
} = require("../controllers/interviewController");

router.use(authenticateToken);

router.get("/", getInterviews);
router.post("/", addInterview);
router.put("/:id", editInterview);
router.delete("/:id", removeInterview);

module.exports = router;
