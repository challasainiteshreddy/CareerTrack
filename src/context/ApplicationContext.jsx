import { createContext, useContext, useEffect, useState } from "react";
import {
    getApplications,
    addApplication as createApplicationApi,
    updateApplication as updateApplicationApi,
    deleteApplication as deleteApplicationApi
} from "../services/applicationService";
const ApplicationContext = createContext();
function ApplicationProvider({ children }) {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [adding, setAdding] = useState(false);
    const [updating, setUpdating] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
   const fetchApplications = async () => {
        try {
            setLoading(true);
            setError("");
             await new Promise((resolve) => setTimeout(resolve, 1000));
            const data = await getApplications();
            const formattedData = data.map((application) => ({
                ...application,
                appliedDate: application.applied_date,
                jobUrl: application.job_url,
                notes: application.description
            }));
            setApplications(formattedData);
        } catch (error) {
            console.error("Failed to fetch applications:", error);
            setError(
                error.response?.data?.message ||
                "Unable to load applications. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchApplications();
    }, []);
    const addApplication = async (application) => {
        try {
            setAdding(true);
            setError("");
            setSuccess("");
            const response = await createApplicationApi(application);
            const savedApplication = response.application;
            const formattedApplication = {
                ...savedApplication,
                appliedDate: savedApplication.applied_date,
                jobUrl: savedApplication.job_url,
                notes: savedApplication.description
            };
            setApplications((prevApplications) => [
                formattedApplication,
                ...prevApplications
            ]);
            setSuccess("Application added successfully!");
            return formattedApplication;
        } catch (error) {
            console.error("Failed to add application:", error);
            setError(
                error.response?.data?.message ||
                "Unable to add application. Please try again."
            );
            throw error;
        } finally {
            setAdding(false);
        }
    };
    const updateApplication = async (id, updateData) => {
        try {
            setUpdating(true);
            setError("");
            setSuccess("");
            const response = await updateApplicationApi(id, updateData);
            const savedApplication = response.application;
            const formattedApplication = {
                ...savedApplication,
                appliedDate: savedApplication.applied_date,
                jobUrl: savedApplication.job_url,
                notes: savedApplication.description
            };
            setApplications((prevApplications) =>
                prevApplications.map((application) =>
                    application.id === id
                        ? formattedApplication
                        : application
                )
            );
            setSuccess("Application updated successfully!");
            return formattedApplication;
        } catch (error) {
            console.error("Failed to update application:", error);
            setError(
                error.response?.data?.message ||
                "Unable to update application. Please try again."
            );
            throw error;
        } finally {
            setUpdating(false);
        }
    };
    const deleteApplication = async (id) => {
        try {
            setDeleting(true);
            setError("");
            setSuccess("");
            await deleteApplicationApi(id);
            setApplications((prevApplications) =>
                prevApplications.filter(
                    (application) => application.id !== id
                )
            );
            setSuccess("Application deleted successfully!");
        } catch (error) {
            console.error("Failed to delete application:", error);
            setError(
                error.response?.data?.message ||
                "Unable to delete application. Please try again."
            );
            throw error;
        } finally {
            setDeleting(false);
        }
    };
    const clearMessages = () => {
        setError("");
        setSuccess("");
    };
    return (
        <ApplicationContext.Provider
            value={{
                applications,
                loading,
                adding,
                updating,
                deleting,
                error,
                success,
                fetchApplications,
                addApplication,
                updateApplication,
                deleteApplication,
                clearMessages
            }}
        >
            {children}
        </ApplicationContext.Provider>
    );
}
export function useApplications() {
    return useContext(ApplicationContext);
}
export default ApplicationProvider;
