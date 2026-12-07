import {
    createContext,
    useState,
    useContext,
    useEffect
} from "react";

import {
    getInterviews as getInterviewsAPI,
    addInterview as addInterviewAPI,
    updateInterview as updateInterviewAPI,
    deleteInterview as deleteInterviewAPI
} from "../services/interviewService";

const InterviewContext = createContext();

function InterviewProvider({ children }) {
    const [interviews, setInterviews] = useState([]);
    const [loading, setLoading] = useState(false);
    const [adding, setAdding] = useState(false);
    const [updating, setUpdating] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const [error, setError] = useState("");
    const fetchInterviews = async () => {
        try {
            setLoading(true);
            setError("");
            await new Promise((resolve) => setTimeout(resolve, 1000));

            const data = await getInterviewsAPI();
            setInterviews(data);
        } catch (err) {
            console.error("Fetch interviews error:", err);
            setError(
                err.response?.data?.message ||
                "Failed to load interviews. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchInterviews();
    }, []);
    const addInterview = async (interviewData) => {
        try {
            setAdding(true);
            setError("");

            const newInterview = await addInterviewAPI(interviewData);
            await fetchInterviews();

            return newInterview;
        } catch (err) {
            console.error("Add interview error:", err);
            setError(
                err.response?.data?.message ||
                "Failed to add interview. Please try again."
            );
            throw err;
        } finally {
            setAdding(false);
        }
    };
    const updateInterview = async (id, updateData) => {
        try {
            setUpdating(true);
            setError("");

            const updatedInterview = await updateInterviewAPI(id, updateData);
            await fetchInterviews();

            return updatedInterview;
        } catch (err) {
            console.error("Update interview error:", err);
            setError(
                err.response?.data?.message ||
                "Failed to update interview. Please try again."
            );
            throw err;
        } finally {
            setUpdating(false);
        }
    };
    const deleteInterview = async (id) => {
        try {
            setDeleting(true);
            setError("");

            await deleteInterviewAPI(id);
            await fetchInterviews();
        } catch (err) {
            console.error("Delete interview error:", err);
            setError(
                err.response?.data?.message ||
                "Failed to delete interview. Please try again."
            );
            throw err;
        } finally {
            setDeleting(false);
        }
    };

    return (
        <InterviewContext.Provider
            value={{
                interviews,
                loading,
                adding,
                updating,
                deleting,
                error,
                fetchInterviews,
                addInterview,
                updateInterview,
                deleteInterview
            }}
        >
            {children}
        </InterviewContext.Provider>
    );
}

export function useInterviews() {
    return useContext(InterviewContext);
}

export default InterviewProvider;
