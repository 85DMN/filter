import React from "react"
import './ProjectList.css'
import getImageUrl from "../GetUrl/GetUrl"
import getAlt from "../GetUrl/GetAlt"

function ProjectList({project}) {
    return (
        <div className="project-list">
            {project.map((item)=>(
                <div className="project-card">
                    <img src={getImageUrl(item)} alt={getAlt(item)} />
                </div>
            ))}
            <div className="footer"></div>
        </div>
    )
}

export default ProjectList