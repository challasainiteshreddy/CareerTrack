
import { useState } from "react";

function AIAnalyzer() {
    const [resumes, setresumes] = useState(null);
    const [jobdescription, setjobdescription] = useState("");
    const [result, setresult] = useState(false);
    const [error, seterror] = useState("");

    const handleresume = (event) => {
        const file = event.target.files[0];

        if (!file) return;

        if (
            file.type !== "application/pdf" &&
            !file.name.toLowerCase().endsWith(".pdf")
        ) {
            seterror("Please upload a PDF resume.");
            setresumes(null);
            setresult(false);
            event.target.value = "";
            return;
        }

        setresumes(file);
        seterror("");
        setresult(false);
    };

    const handleanalyze = (event) => {
        event.preventDefault();

        if (!resumes) {
            seterror("Please upload your resume first.");
            return;
        }

        if (!jobdescription.trim()) {
            seterror("Please paste the job description.");
            return;
        }

        seterror("");
        setresult(true);
    };

    return (
        <div className="ai-analyzer-page">
            <div className="ai-analyzer-header">
                <div>
                    <h1>AI Resume Analyzer</h1>
                    <p>
                        Discover how well your resume matches your target job.
                    </p>
                </div>

                <span className="ai-analyzer-badge">
                    AI Powered · Demo
                </span>
            </div>

            <form onSubmit={handleanalyze}>
                <section className="ai-analyzer-card">
                    <h2>Upload Resume</h2>
                    <p>Choose your resume in PDF format.</p>

                    <label className="resume-upload-box">
                        <span className="resume-upload-icon">📄</span>

                        <strong>
                            {resumes ? resumes.name : "Choose your resume"}
                        </strong>

                        <span>
                            {resumes
                                ? "PDF selected successfully"
                                : "Click here to upload a PDF"}
                        </span>

                        <input
                            type="file"
                            accept=".pdf,application/pdf"
                            onChange={handleresume}
                        />
                    </label>
                </section>

                <section className="ai-analyzer-card">
                    <h2>Job Description</h2>
                    <p>
                        Paste the job description for the role you want.
                    </p>

                    <textarea
                        className="job-description-input"
                        value={jobdescription}
                        onChange={(event) => {
                            setjobdescription(event.target.value);
                            setresult(false);
                            seterror("");
                        }}
                        placeholder="Paste the job description here..."
                        rows={8}
                    />
                </section>

                {error && (
                    <p className="ai-analyzer-error" role="alert">
                        {error}
                    </p>
                )}

                <button className="analyze-button" type="submit">
                    ✨ Analyze Resume
                </button>
            </form>

            {result && (
                <div className="ai-analyzer-results">
                    <div className="ai-analyzer-results-header">
                        <h2>Analysis Results</h2>
                        <span>Demo Results</span>
                    </div>

                    <section className="ai-analyzer-card">
                        <h3>Match Score</h3>

                        <div className="ai-score-container">
                            <div className="ai-score-circle">
                                <strong>88%</strong>
                                <span>Match</span>
                            </div>

                            <div className="ai-score-description">
                                <h3>Good Match</h3>
                                <p>
                                    Your sample results indicate a strong
                                    match with the job requirements.
                                </p>
                            </div>
                        </div>

                        <div className="ai-score-track">
                            <div
                                className="ai-score-fill"
                                style={{ width: "82%" }}
                            />
                        </div>
                    </section>

                    <div className="ai-results-grid">
                        <section className="ai-analyzer-card">
                            <h3>Matched Skills</h3>

                            {["React", "JavaScript", "REST APIs"].map(
                                (skill) => (
                                    <div
                                        className="ai-skill-item matched"
                                        key={skill}
                                    >
                                        <span>✓</span>
                                        {skill}
                                    </div>
                                )
                            )}
                        </section>

                        <section className="ai-analyzer-card">
                            <h3>Missing Skills</h3>

                            {["Redux", "TypeScript"].map((skill) => (
                                <div
                                    className="ai-skill-item missing"
                                    key={skill}
                                >
                                    <span>⚠</span>
                                    {skill}
                                </div>
                            ))}
                        </section>
                    </div>

                    <section className="ai-analyzer-card">
                        <h3>Resume Suggestions</h3>

                        <ul className="ai-suggestions-list">
                            <li>Add measurable results to your projects.</li>
                            <li>Mention your REST API experience clearly.</li>
                            <li>
                                Add Redux if you have actually used it.
                            </li>
                        </ul>
                    </section>
                </div>
            )}
        </div>
    );
}

export default AIAnalyzer;
