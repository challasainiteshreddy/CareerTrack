import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { useInterviews } from "../context/InterviewContext";
import { useApplications } from "../context/ApplicationContext";
import { useToast } from "../context/ToastContext";
import { useNotifications } from "../context/NotificationContext.jsx";
function EditInterview() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { showToast } = useToast();
    const { interviews, updateInterview, loading } = useInterviews();
    const { applications, loading: applicationsLoading } = useApplications();
    const { addNotification } = useNotifications();
    const interview = interviews.find(
        (item) => item.interview_id === Number(id)
    );

    const interviewDate = interview
        ? new Date(interview.interview_date)
        : null;

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm({
        values: interview
            ? {
                application_id: String(interview.application_id || ""),
                date: interviewDate.toISOString().slice(0, 10),
                time: interviewDate.toTimeString().slice(0, 5),
                round: interview.interview_type || "",
                notes: interview.notes || ""
            }
            : {}
    });

    if (loading || applicationsLoading) {
        return (
            <div className="edit-interview-page">
                <p>Loading interview details...</p>
            </div>
        );
    }

    if (!interview) {
        return (
            <div className="edit-interview-page">
                <h1>Interview not found</h1>
                <button onClick={() => navigate("/interviews")}>
                    Back to Interviews
                </button>
            </div>
        );
    }

    const onSubmit = async (data) => {
        try {
            const updatedInterview = {
                application_id: Number(data.application_id),
                interview_date: `${data.date}T${data.time}:00`,
                interview_type: data.round,
                notes: data.notes || ""
            };

            await updateInterview(interview.interview_id, updatedInterview);

            showToast("Interview updated successfully!", "success");
            addNotification(
                "The interview details were updated!",
                "success",`/interviews/${interview.interview_id}`
            );
            navigate("/interviews");
        } catch (error) {
            console.error("Failed to update interview:", error);

            showToast("Unable to update interview. Please try again.", "error");
        }
    };

    return (
        <div className="edit-interview-page">
            <div className="edit-interview-header">
                <h1>Edit Interview</h1>
                <p>Update your interview details and preparation notes.</p>
            </div>

            <form
                className="edit-interview-form"
                onSubmit={handleSubmit(onSubmit)}
            >
                <div className="form-group">
                    <label>Job Application *</label>

                    <select
                        {...register("application_id", {
                            required: "Please select an application",
                            validate: value =>
                                Number(value) > 0 || "Please select a valid application"
                        })}
                    >
                        <option value="">Select a job application</option>

                        {applications.map((application) => (
                            <option
                                key={application.id}
                                value={application.id}
                            >
                                {application.company} - {application.role}
                            </option>
                        ))}
                    </select>

                    {errors.application_id && (
                        <span className="form-error">
                            {errors.application_id.message}
                        </span>
                    )}
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label>Interview Date *</label>

                        <input
                            type="date"
                            {...register("date", {
                                required: "Date is required",
                                validate:value =>
                                    value=>new Data().toLocalDataeString("en-CA")||
                                "Interview data cannot be in the past"
                            })}
                        />

                        {errors.date && (
                            <span className="form-error">
                                {errors.date.message}
                            </span>
                        )}
                    </div>

                    <div className="form-group">
                        <label>Interview Time *</label>

                        <input
                            type="time"
                            {...register("time", {
                                required: "Time is required"
                            })}
                        />

                        {errors.time && (
                            <span className="form-error">
                                {errors.time.message}
                            </span>
                        )}
                    </div>
                </div>

                <div className="form-group">
                    <label>Interview Round *</label>

                    <select
                        {...register("round", {
                            required: "Interview round is required"
                        })}
                    >
                        <option value="">Select interview round</option>
                        <option value="HR Round">HR Round</option>
                        <option value="Technical Round">Technical Round</option>
                        <option value="Coding Round">Coding Round</option>
                        <option value="Managerial Round">Managerial Round</option>
                        <option value="Final Round">Final Round</option>
                    </select>

                    {errors.round && (
                        <span className="form-error">
                            {errors.round.message}
                        </span>
                    )}
                </div>

                <div className="form-group">
                    <label>Interview Notes</label>

                    <textarea
                        rows="5"
                        {...register("notes")}
                        placeholder="Write your interview notes..."
                    />
                </div>

                <div className="form-actions">
                    <button
                        type="button"
                        className="cancel-button"
                        onClick={() =>
                            navigate(`/interviews/${interview.interview_id}`)
                        }
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        className="submit-button"
                        disabled={
                            isSubmitting ||
                            applicationsLoading ||
                            applications.length === 0
                        }
                    >
                        {isSubmitting ? "Updating..." : "Save Changes"}
                    </button>
                </div>
            </form>
        </div>
    );
}

export default EditInterview;
