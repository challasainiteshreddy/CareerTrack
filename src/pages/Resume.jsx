
import { useEffect, useRef, useState } from "react";

function Resume() {
    const fileInputRef = useRef(null);
    const objectUrlsRef = useRef(new Set());

    const [resumes, setResumes] = useState([]);
    const [error, setError] = useState("");

    const handleUpload = (event) => {
        const files = Array.from(event.target.files || []);

        if (files.length === 0) return;

        const validFiles = files.filter(
            (file) =>
                file.type === "application/pdf" ||
                file.name.toLowerCase().endsWith(".pdf")
        );

        if (validFiles.length !== files.length) {
            setError("Only PDF files are allowed. Invalid files were skipped.");
        } else {
            setError("");
        }

        const newResumes = validFiles.map((file) => {
            const url = URL.createObjectURL(file);
            objectUrlsRef.current.add(url);

            return {
                id: `${Date.now()}-${Math.random()}`,
                name: file.name,
                updated: new Date(
                    file.lastModified || Date.now()
                ).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric"
                }),
                url
            };
        });

        setResumes((prev) => [...prev, ...newResumes]);

        // Allow selecting the same file again.
        event.target.value = "";
    };

    const handleView = (resume) => {
        window.open(resume.url, "_blank", "noopener,noreferrer");
    };

    const handleDelete = (id) => {
        setResumes((prev) => {
            const resumeToDelete = prev.find(
                (resume) => resume.id === id
            );

            if (resumeToDelete) {
                URL.revokeObjectURL(resumeToDelete.url);
                objectUrlsRef.current.delete(resumeToDelete.url);
            }

            return prev.filter((resume) => resume.id !== id);
        });
    };

    useEffect(() => {
        return () => {
            objectUrlsRef.current.forEach((url) => {
                URL.revokeObjectURL(url);
            });

            objectUrlsRef.current.clear();
        };
    }, []);

    return (
        <div className="resume-page">
            <div className="resume-header">
                <div>
                    <h1>My Resumes</h1>
                    <p>
                        Manage and access your resumes in one place.
                    </p>
                </div>

                <button
                    type="button"
                    className="upload-resume-button"
                    onClick={() => fileInputRef.current?.click()}
                >
                    + Upload Resume
                </button>

                <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,application/pdf"
                    multiple
                    hidden
                    onChange={handleUpload}
                />
            </div>

            {error && (
                <p className="resume-error" role="alert">
                    {error}
                </p>
            )}

            <div className="resume-list">
                {resumes.length > 0 ? (
                    resumes.map((resume) => (
                        <div className="resume-card" key={resume.id}>
                            <div className="resume-info">
                                <div>
                                    <h3>{resume.name}</h3>
                                    <p>Updated: {resume.updated}</p>
                                </div>
                            </div>

                            <div className="resume-actions">
                                <button
                                    type="button"
                                    className="view-resume-button"
                                    onClick={() => handleView(resume)}
                                >
                                    View
                                </button>

                                <a
                                    className="download-resume-button"
                                    href={resume.url}
                                    download={resume.name}
                                >
                                    Download
                                </a>

                                <button
                                    type="button"
                                    className="delete-resume-button"
                                    onClick={() => handleDelete(resume.id)}
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="empty-resumes">
                        <div className="empty-resume-icon">PDF</div>
                        <h2>No resumes uploaded yet</h2>
                        <p>Upload a PDF resume to get started.</p>

                        <button
                            type="button"
                            className="upload-resume-button"
                            onClick={() => fileInputRef.current?.click()}
                        >
                            Choose PDF
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Resume;
