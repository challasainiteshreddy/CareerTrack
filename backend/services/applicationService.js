const pool = require("../config/db");

const getAllApplications = async (userId) => {
    const result = await pool.query(
        `SELECT *
         FROM applications
         WHERE user_id = $1
         ORDER BY created_at DESC`,
        [userId]
    );

    return result.rows;
};

const updateApplication = async (userId, id, data) => {
    const {
        company,
        role,
        location,
        salary,
        appliedDate,
        jobUrl,
        notes,
        skills,
        status
    } = data;

    const result = await pool.query(
        `UPDATE applications
         SET company = $1,
             role = $2,
             location = $3,
             salary = $4,
             applied_date = $5,
             job_url = $6,
             description = $7,
             skills = $8,
             status = $9
         WHERE user_id = $10 AND id = $11
         RETURNING *`,
        [
            company,
            role,
            location || null,
            salary || null,
            appliedDate || null,
            jobUrl || null,
            notes || null,
            skills || [],
            status || "Applied",
            userId,
            id
        ]
    );

    return result.rows[0];
};

const createApplication = async (userId, data) => {
    const {
        company,
        role,
        location,
        salary,
        appliedDate,
        jobUrl,
        notes,
        skills
    } = data;

    const result = await pool.query(
        `INSERT INTO applications
        (user_id, company, role, location, salary,
         applied_date, job_url, description, skills)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
         RETURNING *`,
        [
            userId,
            company,
            role,
            location || null,
            salary || null,
            appliedDate || null,
            jobUrl || null,
            notes || null,
            skills || []
        ]
    );

    return result.rows[0];
};
const getApplicationById = async (userId, id) => {
    const result = await pool.query(
        `SELECT *
         FROM applications
         WHERE user_id = $1 AND id = $2`,
        [userId, id]
    );

    return result.rows[0];
};

const deleteApplication = async (userId, id) => {
    const result = await pool.query(
        `DELETE FROM applications
         WHERE user_id = $1 AND id = $2
         RETURNING *`,
        [userId, id]
    );

    return result.rows[0];
};

module.exports = {
    getAllApplications,
    createApplication,
    getApplicationById,
    updateApplication,
    deleteApplication
};