const interviewService = require("../services/interviewService");

const getInterviews = async (req, res) => {
    try {
        const interviews = await interviewService.getInterviews(
            req.user.user_id
        );

        res.status(200).json(interviews);
    } catch (error) {
        console.error("Get interviews error:", error);
        res.status(500).json({
            message: "Failed to fetch interviews"
        });
    }
};

const addInterview = async (req, res) => {
    try {
        const interview = await interviewService.createInterview(
            req.body,
            req.user.user_id
        );

        res.status(201).json(interview);
    } catch (error) {
        console.error("Add interview error:", error);
        res.status(500).json({
            message: "Failed to create interview"
        });
    }
};

const editInterview = async (req, res) => {
    try {
        const interview = await interviewService.updateInterview(
            req.params.id,
            req.body,
            req.user.user_id
        );

        if (!interview) {
            return res.status(404).json({
                message: "Interview not found"
            });
        }

        res.status(200).json(interview);
    } catch (error) {
        console.error("Edit interview error:", error);
        res.status(500).json({
            message: "Failed to update interview"
        });
    }
};

const removeInterview = async (req, res) => {
    try {
        const interview = await interviewService.deleteInterview(
            req.params.id,
            req.user.user_id
        );

        if (!interview) {
            return res.status(404).json({
                message: "Interview not found"
            });
        }

        res.status(200).json({
            message: "Interview deleted successfully"
        });
    } catch (error) {
        console.error("Delete interview error:", error);
        res.status(500).json({
            message: "Failed to delete interview"
        });
    }
};

module.exports = {
    getInterviews,
    addInterview,
    editInterview,
    removeInterview
};
