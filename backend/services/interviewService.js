const pool = require("../config/db");

const getInterviews = async (userId) => {
    const result = await pool.query(
        `SELECT
            i.*,
            a.company,
            a.role
         FROM interviews i
         LEFT JOIN applications a
            ON i.application_id = a.id
         WHERE i.user_id = $1
         ORDER BY i.interview_date`,
        [userId]
    );

    return result.rows;
};

const createInterview = async (data, userId) => {
    const {
        application_id,
        interview_date,
        interview_type,
        notes
    } = data;

    const result = await pool.query(
        `INSERT INTO interviews
         (user_id, application_id, interview_date, interview_type, notes)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING *`,
        [
            userId,
            application_id || null,
            interview_date,
            interview_type,
            notes
        ]
    );

    return result.rows[0];
};

const updateInterview = async (id, data, userId) => {
    const {
        application_id,
        interview_date,
        interview_type,
        notes
    } = data;

    const result = await pool.query(
        `UPDATE interviews
         SET application_id = $1,
             interview_date = $2,
             interview_type = $3,
             notes = $4
         WHERE interview_id = $5 AND user_id = $6
         RETURNING *`,
        [
            application_id || null,
            interview_date,
            interview_type,
            notes,
            id,
            userId
        ]
    );

    return result.rows[0];
};

const deleteInterview = async (id, userId) => {
    const result = await pool.query(
        `DELETE FROM interviews
         WHERE interview_id = $1 AND user_id = $2
         RETURNING *`,
        [id, userId]
    );

    return result.rows[0];
};

module.exports = {
    getInterviews,
    createInterview,
    updateInterview,
    deleteInterview
};
