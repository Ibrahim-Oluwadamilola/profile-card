import {StrictMode} from "react";
import {createRoot} from "react-dom/client";
import "./style.css";


const skills= [
    {
        skill: "HTML+CSS",
        level: "advanced",
        color: "orange",
    },
    {
        skill: "JavaScript",
        level: "advanced",
        color: "blue",
    },
    {
        skill: "Web Design",
        level: "intermediate",
        color: "red",
    },
    {
        skill: "Git and Github",
        level: "advanced",
        color: "yellow",
    },
    {
        skill: "React",
        level: "beginner",
        color: "pink",
    },
]
function App() {
   return( 
    <div className="card">
        <Avater />
        <div className="data">
            <Intro />
            <SkillList />
        </div>
    </div>
   ); 
    
}

function Avater() {
    return <img className="avatar" src="dami.jpeg" alt="Ibrahim Oluwadamilola" />;
}

function Intro() {
    return <div>
        <h1>Ibrahim Oluwadamilola</h1>
        <p>
            Front-end developer. When not coding, 
            i like to cook and sing, or just enjoy listening to sermon.
        </p>
    </div>
}

function SkillList() {
    return ( 
    <div className="skill-list">
        {/* <Skill skill="React" emoji="💪" color="blue" />
        <Skill skill="HTML+CSS" emoji="💪" color="orange"/>
        <Skill skill="JavaScript" emoji="💪" color="red"/>
        <Skill skill="Web Design" emoji="💪" color="pink"/> */}

        {skills.map((skill) => (
            <Skill skill={skill.skill} color={skill.color} level={skill.level} />))}
    </div>
    );
}

function Skill ({skill, color, level }) {
    return ( <div className="skill" style={{backgroundColor: color}}>
        <span>{skill}</span>
        <span>
            {level === "beginnner" && "💪"}
            {level === "intermediate" && "👌"}
            {level === "advanced" && "👍"}
            </span>
    </div>
    );
}

const rootElement = document.getElementById("root");
const root = createRoot(rootElement)
root.render(
    <StrictMode>
        <App />
    </StrictMode>
);