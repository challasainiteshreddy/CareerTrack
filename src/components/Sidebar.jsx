import { Link } from "react-router-dom";
import {
    LayoutDashboard,
    BriefcaseBusiness,
    CalendarDays,
    FileText,
    Target,
    Star,
    ChartNoAxesCombined,
    Bot,
    UserRound
} from "lucide-react";
function Sidebar() {
    return (
        <aside className="sidebar">
            <nav>
                <Link to="/dashboard">
                    <LayoutDashboard /> Dashboard
                </Link>

                <Link to="/applications">
                    <BriefcaseBusiness /> Applications
                </Link>

                <Link to="/interviews">
                    <CalendarDays /> Interviews
                </Link>

                <Link to="/resume">
                    <FileText /> Resume
                </Link>

                <Link to="/skills">
                    <Target /> Skills
                </Link>

                <Link to="/job-match">
                    <Star /> Job Match
                </Link>

                <Link to="/analytics">
                    <ChartNoAxesCombined /> Analytics
                </Link>

                <Link to="/ai-analyzer">
                    <Bot /> AI Analyzer
                </Link>

                <Link to="/profile">
                    <UserRound /> Profile
                </Link>
            </nav>
        </aside>
    );
}

export default Sidebar;
