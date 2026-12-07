import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useApplications } from "../context/ApplicationContext";
import { useToast } from "../context/ToastContext";
import { useNotifications } from "../context/NotificationContext.jsx";
function AddApplication() {
    const navigate = useNavigate();
    const {
        addApplication,
        adding,
        error,
        success,
        clearMessages
    } = useApplications();
    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm();
    const { showToast } = useToast();
    const { addNotification } = useNotifications();
    const onSubmit = async (data) => {
        clearMessages();
        const application = {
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
            await addApplication(application);
            showToast("Application added successfully!", "success");
            addNotification(
                "A new job application was added!",
                "success","/applications"
            );
            navigate("/applications");
        } catch (error) {
            console.error("Failed to add application:", error);
        }
    };   
    return (
        <div className="add-application-page">
            <div className="add-application-header">
                <h1>Add Application</h1>
                <p>
                    Add a new job application to your CareerTrack.
                </p>
            </div>
            <form
                className="application-form"
                onSubmit={handleSubmit(onSubmit)}
            >
                {error && (
                    <p className="form-error">
                        {error}
                    </p>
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
                        {...register("location", {
                            validate: value =>
                                value.trim() !== "" || "Location cannot be empty"
                        })}
                    />
                </div>
                <div className="form-group">
                    <label>Salary</label>
                    <input
                        type="number"
                        placeholder="e.g. 40000"
                        {...register("salary", {
                            valueAsNumber: true,
                            validate: value =>
                                value === undefined ||
                                value === null ||
                                Number.isNaN(value) ||
                                value === 0 ||
                                value > 0 ||
                                "Salary must be a positive number"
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
                        <option value="">Select job type</option>
                        <option value="Internship">Internship</option>
                        <option value="Full-time">Full-time</option>
                        <option value="Part-time">Part-time</option>
                        <option value="Contract">Contract</option>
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
                        disabled={adding}
                    >
                        {adding ? "Saving..." : "Add Application"}
                    </button>
                </div>
            </form>
        </div>
    );
}
export default AddApplication;
