
const express = require("express");
const router = express.Router();

const authenticateToken = require("../middleware/authMiddleware");

const {
    getSkills,
    addSkill
} = require("../controllers/skillController");

router.use(authenticateToken);

router.get("/", getSkills);
router.post("/", addSkill);

module.exports = router;
