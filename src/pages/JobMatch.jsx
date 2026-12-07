import { useState } from "react";
const initialRequiredSkills = [
    "React",
    "JavaScript",
    "Redux",
    "Git",
    "REST API",
    "Node.js"
];

const initialUserSkills = [
    "React",
    "JavaScript",
    "Git",
    "REST API"
];
function JobMatch(){
    const [jobTitle,setJobTitle]=useState("Frontend Developer");
    const [requiredskills,setRequiredskills]=useState(initialRequiredSkills);
    const [userSkills,setUserskills]=useState(initialUserSkills);
    const [newRequiredskill,setnewRequiredskill]=useState("");
    const [newuserskill,setnewuserskill]=useState("");
    const [error,seterror]=useState("");

    const normalize=(skill)=> skill.trim().toLowerCase();
    const matchedskills=requiredskills.filter((rs)=>
    userSkills.some(
        (us)=>normalize(us) === normalize(rs)
    ));
    const missingskills=requiredskills.filter(
        (rs)=>
            !userSkills.some(
                (us)=>
                    normalize(us) === normalize(rs)
            )
    );
    const matchscore=requiredskills.length
        ? Math.round((matchedskills.length / requiredskills.length) * 100)
        :0;

    const addrequiredskill=(event)=>{
        event.preventDefault();
        const skill=newRequiredskill.trim();
        if(!skill){
            seterror("Enter a required skill...");
            return;
        }
        if(requiredskills.some((rs)=>
        normalize(rs) === normalize(skill))){
            seterror("The required skill already exists.");
            return;
        }
        setRequiredskills((prev)=>[...prev,skill]);
        setnewRequiredskill("");
        seterror("");
    };

    const adduserskill=(event)=>{
        event.preventDefault();
        const skill=newuserskill.trim();
        if(!skill){
            seterror("Enter a skill you have..");
            return;

        }
        if(userSkills.some((us)=>normalize(us) === normalize(skill))){
            seterror("You already have this skill.");
            return;
        }
        setUserskills((prev) => [...prev,skill]);
        setnewuserskill("");
        seterror("");

    };
    const removeuserskill=(removeskill)=>{
        setUserskills((prev)=>
            prev.filter(
                (skill)=>normalize(skill) !== normalize(removeskill)
            )
        );
    };
    const removerequiredskill=(removeskill)=>{
        setRequiredskills((prev)=>
            prev.filter(
                (skill)=>normalize(skill) !== normalize(removeskill)
            )
        );
    };

        return(
            <div className="job-match-page">
                <div className="job-match-header">
                    <div>
                        <h1> Job Match</h1>
                        <p>Discover how well your skills match a job's requirements.</p>

                    </div>
                </div>
                <section className="job-match-card">
                    <label htmlFor="jobTitle">Job Title</label>
                    <input
                        id="jobTitle"
                        type="text"
                        value={jobTitle}
                        onChange={(e)=>setJobTitle(e.target.value)}
                        placeholder="Enter a job title"/>
                    <div className="match-score-section">
                        <div className="match-score-heading">
                            <div>
                                <p>Overall Match</p>
                                <h2>{matchscore}%</h2>
                            </div>
                            <span>
                                {matchedskills.length} / {requiredskills.length}{" "}
                                Skills matched
                            </span>
                        </div>
                        <div className="match-progress-track">
                            <div  className="match-progress-fill"
                            style={{width:`${matchscore}%`}}/>
                        </div>
                    </div>
                </section>
                {error && (
                    <p className="skills-error" role="alert">
                        {error}
                    </p>
                )}
                <section className="job-match-card">
                    <h2>Skills Analysis</h2>
                    <p className="job-match-subtitle">
                        Requirements for {jobTitle.trim() || "this job"}
                    </p>
                    <div className="match-skills-list">
                        {requiredskills.map((skill)=>{
                            const isMatched=userSkills.some(
                                (us)=>
                                        normalize(us) === normalize(skill)
                            );
                            return(
                                <div className="match-skill-row" key={skill}>
                                    <div className="match-skill-name">
                                        <span 
                                            className={
                                                isMatched ? "match-icon matched"
                                                : "match-icon missing"
                                            }>
                                                {isMatched ? "✓" : "✗"}
                                            </span>
                                            <span>{skill}</span>
                                    </div>
                                    <div className="match-skill-actions">
                                        <span className={
                                            isMatched
                                                ? "match-status matched"
                                                : "match-status missing"
                                        }>
                                            {isMatched ? "Matched" :"Missing"}
                                        </span>
                                        <button type="button"
                                            className="skill-delete-button"
                                            onClick={()=>removerequiredskill(skill)}>
                                                Remove
                                            </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                    <form className="job-match-add-form"
                        onSubmit={addrequiredskill}>
                            <input 
                                type="text"
                                value={newRequiredskill}
                                onChange={(event)=>setnewRequiredskill(event.target.value)}
                                placeholder="Add a Required Skill"
                                aria-label="New required skill"/>
                                <button type="submit">Add Requirement</button>
                        </form>
                </section>
                <section className="job-match-card">
                    <h2>My Skills</h2>
                    <p className="job-match-subtitle">
                        Add or remove your skills to see the score update.
                    </p>
                    <div className="missing-skill-tags">
                        {userSkills.map((skill)=>(
                            <span className="user-skill-tag" key={skill}>
                                {skill}

                                <button 
                                    type="button"
                                    onClick={()=>removeuserskill(skill)}
                                    aria-label={`Remove ${skill}`}>
                                        x
                                    </button>
                            </span>
                        ))}
                    </div>
                    <form className="job-match-add-form" onSubmit={adduserskill}>
                        <input
                            type="text"
                            value={newuserskill}
                            onChange={(event)=>setnewuserskill(event.target.value)}
                            placeholder="Add a skill you have"
                            aria-label="New skill you have"/>
                            <button type="submit">Add My skill</button>
                    </form>
                </section>



                <section className="job-match-card">
                    <h2>Recommended Next Steps</h2>
                    {missingskills.length > 0 ?(
                        <>
                            <p>
                                Focus on these skills to cover more of the job's
                                requirements:
                            </p>
                            <div className="missing-skill-tags">
                                {missingskills.map((skill)=>(
                                    <span key={skill}>{skill}</span>
                                ))}
                            </div>
                        </>
                    ):(
                        <p>
                            You have all the listed skills. Review the job
                            description for any additional requirements.
                        </p>
                    )}
                </section>
            </div>
        );
}
export default JobMatch;