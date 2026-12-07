import { useNavigate, useParams } from "react-router-dom";
import { useApplications } from "../context/ApplicationContext";
import { useEffect } from "react";
function ApplicationDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const {
        applications,
        loading,
        error,
        fetchApplications
    } = useApplications();

    const application = applications.find(
        (app) => app.id === Number(id)
    );
    useEffect(() => {
        fetchApplications();
    }, [id]);
    if (loading) {
        return <h2>Loading application details...</h2>;
    }

    if (error) {
        return (
            <div>
                <h2>Unable to load application details.</h2>
                <p>{error}</p>
                <button onClick={fetchApplications}>
                    Try Again
                </button>
            </div>
        );
    }

    if (!application) {
        return <h1>Application not found</h1>;
    }

    return (
        <div className="application-details">
            <div className="details-header">
                <div>
                    <h1>{application.company}</h1>
                    <h2>{application.role}</h2>
                </div>

                <span
                    className={`status ${application.status.toLowerCase()}`}
                >
                    {application.status}
                </span>
            </div>

            <div className="details-info">
                <p>
                    <strong>Location:</strong> {application.location}
                </p>

                <p>
                    <strong>Salary:</strong> {application.salary}
                </p>

                <p>
                    <strong>Job Type:</strong> {application.type}
                </p>

                <p>
                    <strong>Applied:</strong> {application.appliedDate}
                </p>
            </div>

            <div className="details-section">
                <h3>Skills</h3>

                <div className="skills-list">
                    {application.skills.map((skill, index) => (
                        <span key={index} className="skill-tag">
                            ✓ {skill}
                        </span>
                    ))}
                </div>
            </div>

            <div className="details-section">
                <h3>Job Description</h3>

                <p>
                    {application.notes ||
                        "No job description available."}
                </p>
            </div>

            <div className="details-section">
                <h3>Notes</h3>

                <p>
                    {application.notes || "No notes added."}
                </p>
            </div>

            <div className="details-actions">
                <button
                    onClick={() =>
                        navigate(
                            `/applications/${application.id}/edit`
                        )
                    }
                >
                    Edit Application
                </button>

                <button
                    onClick={() =>
                        navigate("/applications")
                    }
                >
                    Back to Applications
                </button>
            </div>
        </div>
    );
}

export default ApplicationDetails;