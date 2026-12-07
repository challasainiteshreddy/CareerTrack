import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useInterviews } from "../context/InterviewContext";
import { useApplications } from "../context/ApplicationContext";
import { useToast } from "../context/ToastContext";
import { useNotifications } from "../context/NotificationContext.jsx";
function AddInterview() {
    const navigate = useNavigate();
    const { showToast } = useToast();
    const { addInterview } = useInterviews();
    const { addNotification } = useNotifications();

    const {
        applications,
        loading: applicationsLoading
    } = useApplications();

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm();

    const onSubmit = async (data) => {
        try {
            const interviewData = {
                application_id: Number(data.application_id),
                interview_date: `${data.date}T${data.time}:00`,
                interview_type: data.round,
                notes: data.notes || ""
            };

            await addInterview(interviewData);
            showToast("Interview added successfully!", "success");
            addNotification(
                "A new interview was added!",
                "success","/interviews"
            );
            navigate("/interviews");
        } catch (error) {
            console.error("Failed to add interview:", error);

            alert(
                error.response?.data?.message ||
                "Unable to add interview. Please try again."
            );
        }
    };

    return (
        <div className="add-interview-page">
            <div className="add-interview-header">
                <h1>Add Interview</h1>
                <p>
                    Add details of an interview for one of your saved job applications.
                </p>
            </div>

            <form
                className="interview-form"
                onSubmit={handleSubmit(onSubmit)}
            >
                <div className="form-group">
                    <label>Job Application *</label>

                    <select
                        {...register("application_id", {
                            required: "Please select an application"
                        })}
                        disabled={applicationsLoading}
                    >
                        <option value="">
                            {applicationsLoading
                                ? "Loading applications..."
                                : "Select a job application"}
                        </option>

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

                    {!applicationsLoading && applications.length === 0 && (
                        <small>
                            No applications found. Add a job application first.
                        </small>
                    )}
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label>Interview Date *</label>

                        <input
                            type="date"
                            {...register("date", {
                                required: "Interview date is required"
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
                                required: "Interview time is required"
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
                    <label>Notes</label>

                    <textarea
                        rows="5"
                        placeholder="Add your interview notes..."
                        {...register("notes")}
                    />
                </div>

                <div className="form-actions">
                    <button
                        type="button"
                        className="cancel-button"
                        onClick={() => navigate("/interviews")}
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
                        {isSubmitting ? "Saving..." : "Add Interview"}
                    </button>
                </div>
            </form>
        </div>
    );
}

export default AddInterview;
