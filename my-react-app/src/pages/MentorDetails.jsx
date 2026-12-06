import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import "./MentorDetails.css";

const mentors = {
  "1": {
    id: 2,
    initials: "EEW",
    name: "Engineer Erick Were",
    role: "Software Engineer · Career Mentor",
    bio: "Mr. Erick supports students and early-career professionals as they explore technology careers, build confidence, and prepare for opportunities.",
    about: "With experience in software development and mentoring, Mr. Erick enjoys helping learners set practical goals and take the next step in their career journey.",
    tags: ["Career planning", "Web development", "CV guidance"],
    areas: ["Exploring career paths in technology", 
            "Preparing a CV and portfolio", 
            "Planning learning goals", 
            "Preparing for interviews"
          ]
  },

  "2": {
    id: 1,
    initials: "AM",
    name: "Alex Miano",
    role: "Full-stack Developer · Career Mentor",
    bio: "A technology mentor dedicated to helping young people develop digital skills, explore career opportunities, and build confidence in the digital eceonomy.",
    about: "With experience in full-stack development and mentoring, Alex enjoys helping learners set practical goals and take the next step in their career journey.",
    tags: ["Digital skills and technology careers", "Full-Stack and web development"],
    areas: ["Finding opportunities in the digital economy", 
            "Scholarship and funding guidance", 
            "Career planning and goal setting", 
            "Preparing for interviews",
            "Web and full-stack development fundamentals"
          ]
  },

  "3": {
    id: 3,
    initials: "ETTI",
    name: "eMobilis Training Tech Institute",
    role: "Tech Institute · Career Mentor",
    bio: "eMobilis is a tech training institute that equips young people with digital, software development, and mobile technology skills.",
    about:"Mentorship from the eMobilis team can help learners learn how to turn their technology knowledge into practical projects, strengthen their digital skills, and explore pathways into the technology industry.",
    tags: ["Web and software development", "Digital skills", "Mobile applications", "Cybersecurity"],
    areas: ["Career readiness and professional growth", 
            "Practical project development and portfolio building", 
            "Mobile application development and deployment", 
            "Digital skills and technology career exploration",
            "Cybersecurity fundamentals and best practices"
          ]
  },
};

function MentorDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const mentor = mentors[id];

  if (!mentor) {
    return (
      <main className="mentor-details-page">
        <section className="mentor-details-card">
          <h1>Mentor not found</h1>
          <p>Please select a mentor from the mentors page.</p>
        </section>
      </main>
    );
  }

  return (
    <main className="mentor-details-page">
      <section className="mentor-details-card">
        <div className="mentor-avatar" aria-hidden="true">
          {mentor.initials}
        </div>

        <p className="mentor-eyebrow">HERPATH MENTOR</p>

        <h1>{mentor.name}</h1>

        <p className="mentor-role">{mentor.role}</p>

        <p className="mentor-bio">{mentor.bio}</p>

        <div className="mentor-tags">
          {mentor.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <section className="mentor-details-section">
          <h2>About the mentor</h2>
          <p>{mentor.about}</p>
        </section>

        <section className="mentor-details-section">
          <h2>Areas of support</h2>
          <ul>
            {mentor.areas.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
        </section>

        <button 
         className="mentor-contact-button" 
         type="button" 
         onClick={() => 
          navigate("/request-mentorship", {
            state: { mentorId: mentor.id },
          })
          }
        >
          Request mentorship
        </button>
      </section>
    </main>
  );
}

export default MentorDetails;