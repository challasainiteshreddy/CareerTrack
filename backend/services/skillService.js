
const pool = require("../config/db");

const getSkills = async (userId) => {
    const result = await pool.query(
        "SELECT * FROM skills WHERE user_id = $1 ORDER BY skill_name",
        [userId]
    );

    return result.rows;
};

const createSkill = async (data, userId) => {
    const { skill_name, proficiency } = data;

    const result = await pool.query(
        `INSERT INTO skills (user_id, skill_name, proficiency)
         VALUES ($1, $2, $3)
         RETURNING *`,
        [userId, skill_name, proficiency]
    );

    return result.rows[0];
};

module.exports = {
    getSkills,
    createSkill
};
