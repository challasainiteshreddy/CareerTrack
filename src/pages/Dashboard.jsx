import {useApplications} from "../context/ApplicationContext";
function Dashboard() {
    const {applications}=useApplications();
    const totalApplications=applications.length;
    const interviews=applications.filter(
        (appl)=>appl.status==="Interview"
    ).length;
    const offers=applications.filter(
        (appl)=>appl.status==="Offer"
    ).length;
    const rejected=applications.filter(
        (appl)=>appl.status==="Rejected"
    ).length;
   const successRate=
    totalApplications > 0
    ? Math.round((offers / totalApplications) * 100)
    : 0;
    return(
        <div className="dashboard">
            <div className="dashboard-header">
                <h1> Dashboard </h1>
                <p>Here's an overview of your job applications.</p>
            </div>
            <div className="dashboard-status">
                <div className="stat-card">
                    <h3>Total Applications</h3>
                    <p>{totalApplications}</p>
                </div>
                <div className="stat-card">
                    <h3>Interviews</h3>
                    <p>{interviews}</p>
                </div>
                <div className="stat-card">
                    <h3>Offers</h3>
                    <p>{offers}</p>
                </div>
                <div className="stat-card">
                    <h3>Rejected</h3>
                    <p>{rejected}</p>
                </div>
                <div className="stat-card">
                    <h3>Success Rate</h3>
                    <p>{successRate}%</p>
                </div>
            </div>
            <div className="success-rate-card">
                <h2> Application Success Rate </h2>
                <p>{successRate}%</p>
            </div>
            <div className="weekly-applications-card">
                <h2> Applications This Week </h2>
                <div className="weekly-charrt">
                    <div>
                        <span>Mon</span>
                        <div className="chart-bar" style={{ height: "40px" }}></div>
                    </div>

                    <div>
                        <span>Tue</span>
                        <div className="chart-bar" style={{ height: "70px" }}></div>
                    </div>

                    <div>
                        <span>Wed</span>
                        <div className="chart-bar" style={{ height: "50px" }}></div>
                    </div>

                    <div>
                        <span>Thu</span>
                        <div className="chart-bar" style={{ height: "90px" }}></div>
                    </div>

                    <div>
                        <span>Fri</span>
                        <div className="chart-bar" style={{ height: "60px" }}></div>
                    </div>

                    <div>
                        <span>Sat</span>
                        <div className="chart-bar" style={{ height: "30px" }}></div>
                    </div>

                    <div>
                        <span>Sun</span>
                        <div className="chart-bar" style={{ height: "20px" }}></div>
                    </div>
                </div>
            </div>
        </div>
    );

}
export default Dashboard;