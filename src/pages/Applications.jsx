import { useState } from "react";
import { useNavigate } from "react-router-dom";
import SkeletonLoader from "../components/SkeletonLoader";
import ApplicationCard from "../components/ApplicationCard";
import EmptyState from "../components/EmptyState";
import { useApplications } from "../context/ApplicationContext";

function Applications() {
    const {
        applications,
        loading,
        error,
        fetchApplications
    } = useApplications();

    const navigate = useNavigate();

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [sort, setSort] = useState("newest");

    const filteredApplications = applications.filter((application) => {
        const matchesSearch =
            (application.company || "")
                .toLowerCase()
                .includes(search.toLowerCase()) ||
            (application.role || "")
                .toLowerCase()
                .includes(search.toLowerCase());

        const matchesStatus =
            statusFilter === "All" ||
            application.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    const sortedApplications = [...filteredApplications].sort((a, b) => {
        if (sort === "newest") {
            return new Date(b.appliedDate) - new Date(a.appliedDate);
        }

        if (sort === "oldest") {
            return new Date(a.appliedDate) - new Date(b.appliedDate);
        }

        if (sort === "company") {
            return (a.company || "").localeCompare(b.company || "");
        }

        return 0;
    });

    return (
        <div className="applications-page">
            <h1>Applications</h1>

            <p>Track and manage your job applications.</p>

            <button onClick={() => navigate("/add-application")}>
                + Add Application
            </button>

            <div className="application-controls">
                <input
                    type="text"
                    placeholder="Search company or role..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <div className="filter-buttons">
                    {["All", "Applied", "Interview", "Rejected", "Offer"].map(
                        (status) => (
                            <button
                                key={status}
                                className={
                                    statusFilter === status
                                        ? "active-filter"
                                        : ""
                                }
                                onClick={() => setStatusFilter(status)}
                            >
                                {status}
                            </button>
                        )
                    )}
                </div>

                <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                >
                    <option value="newest">Newest</option>
                    <option value="oldest">Oldest</option>
                    <option value="company">Company</option>
                </select>
            </div>

            <div className="applications-list">
                {loading ? (
                    <SkeletonLoader count={3} />
                ) : error ? (
                    <div>
                        <p>{error}</p>
                        <button onClick={fetchApplications}>
                            Try Again
                        </button>
                    </div>
                ) : applications.length === 0 ? (
                    <EmptyState
                        icon="📂"
                        title="No applications yet"
                        description="Start tracking your job search by adding your first job application."
                        buttonText="Add Your First Application"
                        buttonLink="/add-application"
                    />
                ) : sortedApplications.length === 0 ? (
                    <EmptyState
                        icon="🔍"
                        title="No matching applications"
                        description="We couldn't find any applications matching your search or selected filter. Try changing them."
                        buttonText="Clear Search and Filters"
                        buttonLink="/applications"
                    />
                ) : (
                    sortedApplications.map((application) => (
                        <ApplicationCard
                            key={application.id}
                            application={application}
                        />
                    ))
                )}
            </div>
        </div>
    );
}

export default Applications;
