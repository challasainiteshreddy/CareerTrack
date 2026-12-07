import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useInterviews } from "../context/InterviewContext";
import { useToast } from "../context/ToastContext";
import { useNotifications } from "../context/NotificationContext.jsx";
import Modal from "./Modal";

function InterviewCard({ interview }) {
    const navigate = useNavigate();
    const { deleteInterview } = useInterviews();
    const { showToast } = useToast();
    const { addNotification } = useNotifications();

    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [deleting, setDeleting] = useState(false);

    const handleDelete = async () => {
        try {
            setDeleting(true);

            await deleteInterview(interview.interview_id);

            showToast("Interview deleted successfully!", "success");

            addNotification(
                "The interview was deleted!",
                "info",
                "/interviews"
            );

            setShowDeleteModal(false);
        } catch (error) {
            console.error("Failed to delete interview:", error);
            showToast(
                "Unable to delete interview. Please try again.",
                "error"
            );
        } finally {
            setDeleting(false);
        }
    };

    const interviewDate = new Date(interview.interview_date);

    const formattedDate = interviewDate.toLocaleDateString();
    const formattedTime = interviewDate.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });

    const status =
        interviewDate >= new Date() ? "Upcoming" : "Completed";

    return (
        <div className="interview-card">
            <div className="interview-main">
                <div>
                    <h2>{interview.company || "Unknown Company"}</h2>
                    <h3>{interview.role || "Unknown Role"}</h3>
                </div>

                <span className={`interview-status ${status.toLowerCase()}`}>
                    {status}
                </span>
            </div>

            <div className="interview-info">
                <p>📅 {formattedDate}</p>
                <p>🕐 {formattedTime}</p>
                <p>🎯 {interview.interview_type}</p>
            </div>

            <div className="interview-actions">
                <button
                    onClick={() =>
                        navigate(`/interviews/${interview.interview_id}`)
                    }
                >
                    View Details
                </button>

                <button
                    onClick={() => setShowDeleteModal(true)}
                    className="delete-button"
                    disabled={deleting}
                >
                    Delete
                </button>
            </div>

            {showDeleteModal && (
                <Modal
                    title="Delete interview?"
                    message={`Are you sure you want to delete the interview with ${interview.company || "this company"}? This action cannot be undone.`}
                    confirmText={deleting ? "Deleting..." : "Delete"}
                    danger={true}
                    onCancel={() => setShowDeleteModal(false)}
                    onConfirm={handleDelete}
                />
            )}
        </div>
    );
}

export default InterviewCard;
