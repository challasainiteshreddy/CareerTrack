import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { ThemeProvider } from "./context/ThemeContext.jsx";
import { ToastProvider } from "./context/ToastContext";
import AuthProvider from "./context/AuthContext.jsx";
import ApplicationProvider from "./context/ApplicationContext.jsx";
import InterviewProvider from "./context/InterviewContext.jsx";
import { NotificationProvider } from "./context/NotificationContext";
createRoot(document.getElementById("root")).render(
    <StrictMode>
        <ThemeProvider>
            <ToastProvider>
                <AuthProvider>
                    <NotificationProvider>
                        <ApplicationProvider>
                            <InterviewProvider>
                                <App />
                            </InterviewProvider>
                        </ApplicationProvider>
                    </NotificationProvider>
                </AuthProvider>
            </ToastProvider>
        </ThemeProvider>
    </StrictMode>
);
