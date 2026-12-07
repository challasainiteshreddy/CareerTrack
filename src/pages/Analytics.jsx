
import { useMemo } from "react";
import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    LineChart,
    Line
} from "recharts";

import { useApplications } from "../context/ApplicationContext";

function Analytics() {
    const { applications, loading, error } = useApplications();
    const statusData = useMemo(() => {
        const statuses = [
            "Applied",
            "Interview",
            "Rejected",
            "Offer"
        ];

        return statuses.map((status) => ({
            status,
            count: applications.filter(
                (app) => app.status === status
            ).length
        }));
    }, [applications]);
    const timelineData = useMemo(() => {
        const monthlyCounts = {};

        applications.forEach((app) => {
            const date = new Date(app.appliedDate);

            if (Number.isNaN(date.getTime())) return;

            const month = `${date.getFullYear()}-${String(
                date.getMonth() + 1
            ).padStart(2, "0")}`;

            monthlyCounts[month] = (monthlyCounts[month] || 0) + 1;
        });

        return Object.entries(monthlyCounts)
            .sort(([a], [b]) => a.localeCompare(b))
            .map(([month, count]) => {
                const [year, monthNumber] = month.split("-");

                const label = new Date(
                    Number(year),
                    Number(monthNumber) - 1
                ).toLocaleString("en-US", {
                    month: "short",
                    year: "numeric"
                });

                return { month: label, count };
            });
    }, [applications]);

    if (loading) {
        return (
            <div className="analytics-page">
                <p>Loading analytics...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="analytics-page">
                <h2>Unable to load analytics</h2>
                <p>{error}</p>
            </div>
        );
    }

    return (
        <div className="analytics-page">
            <div className="analytics-header">
                <h1>Application Analytics</h1>
                <p>Understand your job application progress.</p>
            </div>

            <div className="analytics-grid">
                <div className="analytics-card">
                    <h2>Applications by Status</h2>

                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={statusData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="status" />
                            <YAxis allowDecimals={false} />
                            <Tooltip />
                            <Bar dataKey="count" fill="#6366f1" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="analytics-card">
                    <h2>Applications Over Time</h2>

                    {timelineData.length === 0 ? (
                        <p>No application date data available yet.</p>
                    ) : (
                        <ResponsiveContainer width="100%" height={300}>
                            <LineChart data={timelineData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="month" />
                                <YAxis allowDecimals={false} />
                                <Tooltip />
                                <Line
                                    type="monotone"
                                    dataKey="count"
                                    stroke="#10b981"
                                    strokeWidth={3}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Analytics;
