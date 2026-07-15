import React from "react";

function Skills() {

const skills = [
"HTML",
"CSS",
"JavaScript",
"React",
"Bootstrap",
"Git",
"GitHub",
"Node.js"
];

return(

<section id="skills" className="section">

<h1>Skills</h1>

<div className="skills">

{skills.map((skill,index)=>(

<span className="skill" key={index}>

{skill}

</span>

))}

</div>

</section>

);

}

export default Skills;