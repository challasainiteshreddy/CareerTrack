
const applicationService = require("../services/applicationService");

const getApplications = async (req, res) => {
    try {
        const userId = req.user.user_id;

        const applications = await applicationService.getAllApplications(userId);

        res.json(applications);
    } catch (error) {
        console.error("Error fetching applications:", error.message);

        res.status(500).json({
            message: "Failed to fetch applications"
        });
    }
};
const getApplicationById = async (req, res) => {
    try {
        const userId = req.user.user_id;
        const id = req.params.id;

        const application = await applicationService.getApplicationById(
            userId,
            id
        );

        if (!application) {
            return res.status(404).json({
                message: "Application not found"
            });
        }

        res.json(application);

    } catch (error) {
        console.error("Error fetching application:", error.message);

        res.status(500).json({
            message: "Failed to fetch application"
        });
    }
};
const addApplication = async (req, res) => {
    try {
        const userId = req.user.user_id;
        const { company, role } = req.body;

        if (!company || !role) {
            return res.status(400).json({
                message: "Company and role are required"
            });
        }

        const application = await applicationService.createApplication(
            userId,
            req.body
        );

        res.status(201).json({
            message: "Application added successfully",
            application
        });
    } catch (error) {
        console.error("FULL ERROR:", error);

        res.status(500).json({
            message: error.message
        });
    }
};

const updateApplication = async (req, res) => {
    try {
        const userId = req.user.user_id;
        const id = req.params.id;

        const application = await applicationService.updateApplication(
            userId,
            id,
            req.body
        );

        if (!application) {
            return res.status(404).json({
                message: "Application not found"
            });
        }

        res.json({
            message: "Application updated successfully",
            application
        });

    } catch (error) {
        console.error("Error updating application:", error.message);

        res.status(500).json({
            message: "Failed to update application"
        });
    }
};

const deleteApplication = async (req, res) => {
    try {
        const userId = req.user.user_id;
        const id = req.params.id;

        const application = await applicationService.deleteApplication(
            userId,
            id
        );

        if (!application) {
            return res.status(404).json({
                message: "Application not found"
            });
        }

        res.json({
            message: "Application deleted successfully",
            application
        });

    } catch (error) {
        console.error("Error deleting application:", error.message);

        res.status(500).json({
            message: "Failed to delete application"
        });
    }
};

module.exports = {
    getApplications,
    addApplication,
    getApplicationById,
    updateApplication,
    deleteApplication
};