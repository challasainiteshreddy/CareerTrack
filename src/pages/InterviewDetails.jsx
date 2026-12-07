import { useNavigate, useParams } from "react-router-dom";
import { useInterviews } from "../context/InterviewContext";

function InterviewDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const { interviews, loading, error, fetchInterviews } = useInterviews();

    const interview = interviews.find(
        (item) => item.interview_id === Number(id)
    );

    if (loading) {
        return (
            <div className="interview-details-page">
                <p>Loading interview details...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="interview-details-page">
                <h2>Unable to load interview</h2>
                <p>{error}</p>
                <button onClick={fetchInterviews}>
                    Try Again
                </button>
            </div>
        );
    }

    if (!interview) {
        return (
            <div className="interview-details-page">
                <h1>Interview Not Found</h1>
                <p>
                    The interview you are looking for does not exist.
                </p>
                <button onClick={() => navigate("/interviews")}>
                    Back to Interviews
                </button>
            </div>
        );
    }

    const interviewDate = new Date(interview.interview_date);

    const formattedDate = interviewDate.toLocaleDateString();

    const formattedTime = interviewDate.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });

    const status =
        interviewDate >= new Date() ? "Upcoming" : "Completed";

    return (
        <div className="interview-details-page">
            <div className="details-header">
                <div>
                    <h1>{interview.company || "Unknown Company"}</h1>
                    <p>{interview.role || "Unknown Role"}</p>
                </div>

                <span className={`interview-status ${status.toLowerCase()}`}>
                    {status}
                </span>
            </div>

            <div className="interview-details-card">
                <h2>Interview Information</h2>

                <div className="details-grid">
                    <div>
                        <label>Date</label>
                        <p>{formattedDate}</p>
                    </div>

                    <div>
                        <label>Time</label>
                        <p>{formattedTime}</p>
                    </div>

                    <div>
                        <label>Interview Round</label>
                        <p>{interview.interview_type}</p>
                    </div>

                    <div>
                        <label>Status</label>
                        <p>{status}</p>
                    </div>
                </div>

                <div className="details-section">
                    <h3>Interview Notes</h3>
                    <p>
                        {interview.notes || "No notes added yet."}
                    </p>
                </div>
            </div>

            <div className="details-actions">
                <button onClick={() => navigate("/interviews")}>
                    Back to Interviews
                </button>

                <button
                    onClick={() =>
                        navigate(`/interviews/${interview.interview_id}/edit`)
                    }
                >
                    Edit Interview
                </button>
            </div>
        </div>
    );
}

export default InterviewDetails;
