import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApplications } from "../context/ApplicationContext";
import { useToast } from "../context/ToastContext";
import { useNotifications } from "../context/NotificationContext.jsx";
import Modal from "./Modal";

function ApplicationCard({ application }) {
    const navigate = useNavigate();
    const { deleteApplication, deleting } = useApplications();
    const { showToast } = useToast();
    const { addNotification } = useNotifications();

    const [showDeleteModal, setShowDeleteModal] = useState(false);

    const status = application.status || "Applied";

    const handleDelete = async () => {
        try {
            await deleteApplication(application.id);

            showToast("Application deleted successfully!", "success");

            addNotification(
                "A job application was deleted!",
                "info",
                "/applications"
            );

            setShowDeleteModal(false);
        } catch (error) {
            console.error("Delete failed:", error);
            showToast("Failed to delete application.", "error");
        }
    };

    return (
        <div className="application-card">
            <div className="application-main">
                <div>
                    <h2>{application.company || "Unknown Company"}</h2>
                    <h3>{application.role || "Unknown Role"}</h3>
                    <p>{application.location || "Location not specified"}</p>
                </div>

                <span className={`status ${status.toLowerCase()}`}>
                    {status}
                </span>
            </div>

            <div className="application-info">
                <p>
                    Applied: {application.appliedDate || application.applied_date || "Not specified"}
                </p>
                <p>Type: {application.type || "Not specified"}</p>
                <p>Salary: {application.salary || "Not specified"}</p>
            </div>

            <div className="application-actions">
                <button
                    onClick={() => navigate(`/applications/${application.id}`)}
                >
                    View
                </button>

                <button
                    onClick={() => navigate(`/applications/${application.id}/edit`)}
                >
                    Edit
                </button>

                <button
                    onClick={() => setShowDeleteModal(true)}
                    disabled={deleting}
                >
                    Delete
                </button>
            </div>

            {showDeleteModal && (
                <Modal
                    title="Delete application?"
                    message={`Are you sure you want to delete your application to ${application.company}? This action cannot be undone.`}
                    confirmText={deleting ? "Deleting..." : "Delete"}
                    danger={true}
                    onCancel={() => setShowDeleteModal(false)}
                    onConfirm={handleDelete}
                />
            )}
        </div>
    );
}

export default ApplicationCard;
