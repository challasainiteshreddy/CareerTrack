import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useInterviews } from "../context/InterviewContext";
import InterviewCard from "../components/InterviewCard";
import EmptyState from "../components/EmptyState";
import SkeletonLoader from "../components/SkeletonLoader";

function Interviews() {
    const navigate = useNavigate();

    const {
        interviews,
        loading,
        error,
        fetchInterviews
    } = useInterviews();

    const [searchTerm, setSearchTerm] = useState("");
    const [filter, setFilter] = useState("All");
    const [sort, setSort] = useState("soonest");

    const getStatus = (interview) => {
        return new Date(interview.interview_date) >= new Date()
            ? "Upcoming"
            : "Completed";
    };

    const upcomingCount = interviews.filter(
        (interview) => getStatus(interview) === "Upcoming"
    ).length;

    const completedCount = interviews.filter(
        (interview) => getStatus(interview) === "Completed"
    ).length;

    const filteredInterviews = interviews
        .filter((interview) => {
            const company = (interview.company || "").toLowerCase();
            const role = (interview.role || "").toLowerCase();
            const search = searchTerm.toLowerCase();

            const matchesSearch =
                company.includes(search) || role.includes(search);

            const matchesFilter =
                filter === "All" || getStatus(interview) === filter;

            return matchesSearch && matchesFilter;
        })
        .sort((a, b) => {
            if (sort === "soonest") {
                return new Date(a.interview_date) - new Date(b.interview_date);
            }

            if (sort === "latest") {
                return new Date(b.interview_date) - new Date(a.interview_date);
            }

            return (a.company || "").localeCompare(b.company || "");
        });
    if (loading) {
        return (
            <div className="interviews-page">
                <h1>Interview Tracker</h1>
                <h2>LOADING TEST</h2>
                <SkeletonLoader count={3} />
            </div>
        );
    }
    if (error) {
        return (
            <div className="interviews-page">
                <h2>Unable to load interviews</h2>
                <p>{error}</p>
                <button onClick={fetchInterviews}>
                    Try Again
                </button>
            </div>
        );
    }

    return (
        <div className="interviews-page">
            <div className="interviews-header">
                <div>
                    <h1>Interview Tracker</h1>
                    <p>Manage your upcoming and completed interviews.</p>
                </div>

                <button onClick={() => navigate("/interviews/add")}>
                    + Add Interview
                </button>
            </div>

            <div className="interviews-stats">
                <div className="interview-stat-card">
                    <span>Upcoming Interviews</span>
                    <h3>{upcomingCount}</h3>
                </div>

                <div className="interview-stat-card">
                    <span>Completed Interviews</span>
                    <h3>{completedCount}</h3>
                </div>

                <div className="interview-stat-card">
                    <span>Total Interviews</span>
                    <h3>{interviews.length}</h3>
                </div>
            </div>

            <div className="interview-controls">
                <input
                    type="text"
                    placeholder="Search by company or role..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />

                <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                >
                    <option value="All">All Statuses</option>
                    <option value="Upcoming">Upcoming</option>
                    <option value="Completed">Completed</option>
                </select>

                <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                >
                    <option value="soonest">Date: Soonest First</option>
                    <option value="latest">Date: Latest First</option>
                    <option value="company">Company: A-Z</option>
                </select>
            </div>

            <div className="interviews-list">
                {interviews.length === 0 ? (
                    <EmptyState
                        icon="📅"
                        title="No interviews yet"
                        description="Your interview schedule is empty. Add an interview to start tracking your progress."
                        buttonText="Add Your First Interview"
                        buttonLink="/interviews/add"
                    />
                ) : filteredInterviews.length === 0 ? (
                    <div>
                        <EmptyState
                            icon="🔍"
                            title="No matching interviews"
                            description="Try changing your search term or selected filter."
                        />

                        <button
                            onClick={() => {
                                setSearchTerm("");
                                setFilter("All");
                            }}
                        >
                            Clear Search and Filters
                        </button>
                    </div>
                ) : (
                    filteredInterviews.map((interview) => (
                        <InterviewCard
                            key={interview.interview_id}
                            interview={interview}
                        />
                    ))
                )}
            </div>
        </div>
    );
}

export default Interviews;
