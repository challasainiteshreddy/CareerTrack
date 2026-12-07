import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { useApplications } from "../context/ApplicationContext";
import { useToast } from "../context/ToastContext";
import { useNotifications } from "../context/NotificationContext.jsx";
function EditApplication() {
    const navigate = useNavigate();
    const { id } = useParams();
    const { showToast } = useToast();
    const {
        applications,
        updateApplication,
        updating,
        error,
        success,
        clearMessages
    } = useApplications();
    const { addNotification } = useNotifications();
    const application = applications.find(
        (application) => application.id === Number(id)
    );

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm({
        defaultValues: application
            ? {
                ...application,
                skills: Array.isArray(application.skills)
                    ? application.skills.join(", ")
                    : ""
            }
            : {}
    });

    if (!application) {
        return <h1>Application not found.....</h1>;
    }

    const onSubmit = async (data) => {
        clearMessages();

        const updatedApplication = {
            ...data,
            company: data.company.trim(),
            role: data.role.trim(),
            salary: data.salary,
            skills: data.skills
                ? data.skills
                    .split(",")
                    .map(skill => skill.trim())
                    .filter(skill => skill !== "")
                : []
        };

        try {
            await updateApplication(
                application.id,
                updatedApplication
            );
            showToast("Application updated successfully!", "success");
            addNotification(
                "The job application was updated!",
                "success",
                `/applications/${application.id}`
            );
            navigate("/applications");
        } catch (error) {
            console.error("Failed to update application:", error);
        }
    };

    return (
        <div className="add-application-page">

            <div className="add-application-header">
                <h1>Edit Application</h1>

                <p>
                    Update your job application details.
                </p>
            </div>

            <form
                className="application-form"
                onSubmit={handleSubmit(onSubmit)}
            >
                {error && (
                    <p className="form-error">{error}</p>
                )}

                {success && (
                    <p className="form-success">{success}</p>
                )}
                <div className="form-group">
                    <label>Company *</label>

                    <input
                        type="text"
                        placeholder="e.g. Google"
                        {...register("company", {
                            required: "Company is required",
                            validate: value =>
                                value.trim() !== "" || "Company cannot be empty"
                        })}
                    />

                    {errors.company && (
                        <span className="form-error">
                            {errors.company.message}
                        </span>
                    )}
                </div>

                <div className="form-group">
                    <label>Role *</label>

                    <input
                        type="text"
                        placeholder="e.g. Frontend Developer"
                        {...register("role", {
                            required: "Role is required",
                            validate: value =>
                                value.trim() !== "" || "Role cannot be empty"
                        })}
                    />

                    {errors.role && (
                        <span className="form-error">
                            {errors.role.message}
                        </span>
                    )}
                </div>

                <div className="form-group">
                    <label>Location</label>

                    <input
                        type="text"
                        placeholder="e.g. Bangalore"
                        {...register("location")}
                    />
                </div>

                <div className="form-group">
                    <label>Salary</label>

                    <input
                        type="number"
                        placeholder="e.g. 40000"
                        {...register("salary", {
                            setValueAs: value =>
                                value === "" ? null : Number(value),
                            validate: value =>
                                value === null ||
                                (Number.isFinite(value) && value > 0) ||
                                "Salary must be greater than zero"
                        })}
                    />

                    {errors.salary && (
                        <span className="form-error">
                            {errors.salary.message}
                        </span>
                    )}
                </div>

                <div className="form-group">
                    <label>Job Type</label>

                    <select {...register("type")}>
                        <option value="">
                            Select job type
                        </option>

                        <option value="Internship">
                            Internship
                        </option>

                        <option value="Full-time">
                            Full-time
                        </option>

                        <option value="Part-time">
                            Part-time
                        </option>

                        <option value="Contract">
                            Contract
                        </option>
                    </select>
                </div>

                <div className="form-group">
                    <label>Job URL</label>
                        <input
                            type="url"
                            placeholder="https://company.com/job"
                            {...register("jobUrl", {
                                validate: value => {
                                    if (!value) return true;

                                    try {
                                        const url = new URL(value);

                                        return (
                                            url.protocol === "http:" ||
                                            url.protocol === "https:"
                                        ) || "Enter a valid HTTP or HTTPS URL";
                                    } catch {
                                        return "Enter a valid URL";
                                    }
                                }
                            })}
                        />

                        {errors.jobUrl && (
                            <span className="form-error">
                                {errors.jobUrl.message}
                            </span>
                        )}
                </div>

                <div className="form-group">
                    <label>Application Date</label>

                    <input
                        type="date"
                        {...register("appliedDate")}
                    />
                </div>

                <div className="form-group">
                    <label>Skills</label>

                    <input
                        type="text"
                        placeholder="React, JavaScript, Git"
                        {...register("skills")}
                    />

                    <small>
                        Separate skills using commas
                    </small>
                </div>

                <div className="form-group">
                    <label>Notes</label>

                    <textarea
                        rows="5"
                        placeholder="Add notes about this application..."
                        {...register("notes")}
                    />
                </div>

                <div className="form-actions">

                    <button
                        type="button"
                        className="cancel-button"
                        onClick={() => navigate("/applications")}
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        className="submit-button"
                        disabled={updating}
                    >
                        {updating ? "Updating..." : "Update Application"}
                    </button>

                </div>

            </form>
        </div>
    );
}

export default EditApplication;