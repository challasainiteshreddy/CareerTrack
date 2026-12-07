
import { useState } from "react";

const initialSkills = [
    { id: 1, name: "React", level: 80 },
    { id: 2, name: "JavaScript", level: 85 },
    { id: 3, name: "Java", level: 70 },
    { id: 4, name: "SQL", level: 65 },
    { id: 5, name: "Node.js", level: 45 },
    { id: 6, name: "AWS", level: 25 }
];

function Skills() {
    const [skills, setSkills] = useState(initialSkills);
    const [skillName, setSkillName] = useState("");
    const [skillLevel, setSkillLevel] = useState(50);
    const [error, setError] = useState("");

    const averageLevel = skills.length
        ? Math.round(
              skills.reduce((total, skill) => total + skill.level, 0) /
                  skills.length
          )
        : 0;

    const addSkill = (event) => {
        event.preventDefault();

        const name = skillName.trim();

        if (!name) {
            setError("Please enter a skill name.");
            return;
        }

        if (
            skills.some(
                (skill) =>
                    skill.name.toLowerCase() === name.toLowerCase()
            )
        ) {
            setError("This skill already exists.");
            return;
        }

        setSkills((previous) => [
            ...previous,
            {
                id: Date.now(),
                name,
                level: Number(skillLevel)
            }
        ]);

        setSkillName("");
        setSkillLevel(50);
        setError("");
    };

    const updateLevel = (id, level) => {
        setSkills((previous) =>
            previous.map((skill) =>
                skill.id === id
                    ? { ...skill, level: Number(level) }
                    : skill
            )
        );
    };

    const deleteSkill = (id) => {
        setSkills((previous) =>
            previous.filter((skill) => skill.id !== id)
        );
    };

    return (
        <div className="skills-page">
            <div className="skills-header">
                <div>
                    <h1>Skills Tracker</h1>
                    <p>Track your skills and monitor your career growth.</p>
                </div>
            </div>

            <div className="skills-stats">
                <div className="skill-stat-card">
                    <p>Total Skills</p>
                    <h2>{skills.length}</h2>
                </div>

                <div className="skill-stat-card">
                    <p>Average Proficiency</p>
                    <h2>{averageLevel}%</h2>
                </div>

                <div className="skill-stat-card">
                    <p>Advanced Skills</p>
                    <h2>
                        {skills.filter((skill) => skill.level >= 80).length}
                    </h2>
                </div>
            </div>

            <div className="skills-content">
                <section className="skills-panel">
                    <h2>My Skills</h2>
                    <p className="skills-subtitle">
                        Update your proficiency as you improve.
                    </p>

                    {skills.length === 0 ? (
                        <p>No skills added yet. Add your first skill below.</p>
                    ) : (
                        <div className="skills-list">
                            {skills.map((skill) => (
                                <div className="skill-item" key={skill.id}>
                                    <div className="skill-item-header">
                                        <strong>{skill.name}</strong>

                                        <span>{skill.level}%</span>
                                    </div>

                                    <div
                                        className="skill-progress-track"
                                        role="progressbar"
                                        aria-label={`${skill.name} proficiency`}
                                        aria-valuemin={0}
                                        aria-valuemax={100}
                                        aria-valuenow={skill.level}
                                    >
                                        <div
                                            className="skill-progress-fill"
                                            style={{
                                                width: `${skill.level}%`
                                            }}
                                        />
                                    </div>

                                    <div className="skill-item-controls">
                                        <label>
                                            Proficiency
                                            <input
                                                type="range"
                                                min="0"
                                                max="100"
                                                step="5"
                                                value={skill.level}
                                                onChange={(event) =>
                                                    updateLevel(
                                                        skill.id,
                                                        event.target.value
                                                    )
                                                }
                                            />
                                        </label>

                                        <button
                                            type="button"
                                            className="skill-delete-button"
                                            onClick={() =>
                                                deleteSkill(skill.id)
                                            }
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>

                <section className="skills-panel add-skill-panel">
                    <h2>Add a Skill</h2>
                    <p className="skills-subtitle">
                        Add a technology or skill you are learning.
                    </p>

                    <form onSubmit={addSkill}>
                        <label htmlFor="skillName">Skill name</label>

                        <input
                            id="skillName"
                            type="text"
                            placeholder="e.g. Python"
                            value={skillName}
                            onChange={(event) =>
                                setSkillName(event.target.value)
                            }
                        />

                        <label htmlFor="skillLevel">
                            Proficiency: {skillLevel}%
                        </label>

                        <input
                            id="skillLevel"
                            type="range"
                            min="0"
                            max="100"
                            step="5"
                            value={skillLevel}
                            onChange={(event) =>
                                setSkillLevel(event.target.value)
                            }
                        />

                        {error && (
                            <p className="skills-error" role="alert">
                                {error}
                            </p>
                        )}

                        <button className="add-skill-button" type="submit">
                            + Add Skill
                        </button>
                    </form>
                </section>
            </div>
        </div>
    );
}

export default Skills;
