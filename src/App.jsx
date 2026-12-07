import {BrowserRouter,Routes,Route,Navigate} from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/Layout";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Applications from "./pages/Applications";
import AddApplication from "./pages/AddApplication";
import ApplicationDetails from "./pages/ApplicationDetails";
import EditApplication from "./pages/EditApplication";
import Interviews from "./pages/Interviews";
import Resume from "./pages/Resume";
import Skills from "./pages/Skills";
import Analytics from "./pages/Analytics";
import AIAnalyzer from "./pages/AIAnalyzer";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";
import AddInterview from "./pages/AddInterview";
import InterviewDetails from "./pages/InterviewDetails";
import EditInterview from "./pages/EditInterview";
import JobMatch from "./pages/JobMatch";
function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route
                    path="/"
                    element={<Navigate to="/login" replace />}
                />
                <Route
                    path="/login"
                    element={<Login />}
                />
                <Route
                    path="/register"
                    element={<Register />}
                />
                <Route
                    element={
                        <ProtectedRoute>
                            <Layout />
                        </ProtectedRoute>
                    }
                >
                    <Route
                        path="/dashboard"
                        element={<Dashboard />}
                    />
                    <Route
                        path="/applications"
                        element={<Applications />}
                    />
                    <Route
                        path="/add-application"
                        element={<AddApplication />}
                    />
                    <Route
                        path="/applications/:id"
                        element={<ApplicationDetails />}
                    />
                    <Route
                        path="/applications/:id/edit"
                        element={<EditApplication />}
                    />
                    <Route
                        path="/interviews"
                        element={<Interviews />}
                    />
                    <Route
                        path="/interviews/add"
                        element={<AddInterview />}
                    />
                    <Route
                        path="/interviews/:id"
                        element={<InterviewDetails />}
                    />
                    <Route
                        path="/interviews/:id/edit"
                        element={<EditInterview />}
                    />
                    <Route
                        path="/resume"
                        element={<Resume />}
                    />
                    <Route
                        path="/skills"
                        element={<Skills />}
                    />
                    <Route 
                        path="job-match" 
                        element={<JobMatch />} 
                    />
                    <Route
                        path="/analytics"
                        element={<Analytics />}
                    />

                    <Route
                        path="/ai-analyzer"
                        element={<AIAnalyzer />}
                    />

                    <Route
                        path="/profile"
                        element={<Profile />}
                    />
                </Route>
                <Route
                    path="*"
                    element={<NotFound />}
                />
            </Routes>
        </BrowserRouter>
    );
}
export default App;