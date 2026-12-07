
const skillService = require("../services/skillService");

const getSkills = async (req, res) => {
    try {
        const skills = await skillService.getSkills(req.user.user_id);
        res.json(skills);
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch skills" });
    }
};

const addSkill = async (req, res) => {
    try {
        const { skill_name } = req.body;

        if (!skill_name) {
            return res.status(400).json({
                message: "Skill name is required"
            });
        }

        const skill = await skillService.createSkill(
            req.body,
            req.user.user_id
        );

        res.status(201).json(skill);
    } catch (error) {
        res.status(500).json({ message: "Failed to create skill" });
    }
};

module.exports = {
    getSkills,
    addSkill
};
