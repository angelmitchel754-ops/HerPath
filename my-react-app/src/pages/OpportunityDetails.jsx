import "./OpportunityDetails.css";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const opportunities = {
  1: {
    database: 6,
    title: "Frontend Development Internship",
    organization: "Tech Company",
    type: "Internship",
    field: "Web development",
    location: "Remote",
    about:
      "This internship is designed for learners who want to gain practical experience building web interfaces and working with a development team.",
    activities: [
      "Help build and improve responsive web pages.",
      "Work with a team to review and test interface changes.",
      "Learn development workflows and collaboration practices.",
    ],
    requirements: [
      "Basic knowledge of HTML, CSS, and JavaScript.",
      "A willingness to learn and work with feedback.",
      "A small project or portfolio to share, if available.",
    ],
    action: "Apply now",
    note: "Verify internship details with the organization before applying.",
  },

  2: {
    database: 7,
    title: "Digital Marketing Scholarship",
    organization: "Future Skills Foundation",
    type: "Scholarship",
    field: "Digital Marketing",
    location: "Nairobi",
    about:
      "Develop digital marketing skills through structured learning. This scholarship provides an opportunity to build practical knowledge in digital marketing.",
    activities: [
      "Learn digital marketing fundamentals.",
      "Develop skills in online marketing and digital communication.",
      "Build practical knowledge through structured learning.",
    ],
    requirements: [
      "An interest in digital marketing.",
      "A willingness to learn and participate in structured training.",
      "Any additional eligibility requirements specified by the organization.",
    ],
    action: "Apply now",
    note: "Verify scholarship eligibility and application details with the organization before applying.",
  },

  3: {
    database: 8,
    title: "Young Women in STEM Program",
    organization: "STEM Initiative",
    type: "Program",
    field: "STEM",
    location: "Kenya",
    about:
      "Explore learning opportunities in science and technology through the Young Women in STEM Program.",
    activities: [
      "Explore learning opportunities in science and technology.",
      "Develop knowledge and skills in STEM-related fields.",
      "Participate in learning activities offered by the program.",
    ],
    requirements: [
      "An interest in science, technology, engineering, or mathematics.",
      "A willingness to learn and participate in program activities.",
      "Any additional eligibility requirements specified by the organization.",
    ],
    action: "Join now",
    note: "Verify program eligibility and application details with the organization before applying.",
  },
};

function OpportunityDetails() {  
  const { id } = useParams();
  const navigate = useNavigate();

  const opportunity = opportunities[id];

  if (!opportunity) {
    return (
      <main className="opportunity-details-page">
        <h1>Opportunity not found</h1>
        <p>
          The opportunity you are looking for does not exist.
        </p>
      </main>
    );
  }

  return (
    <main className="opportunity-details-page">
      <header className="opportunity-details-header">
        <p className="opportunity-eyebrow">
          OPPORTUNITY DETAILS
        </p>

        <h1>{opportunity.title}</h1>

        <p className="opportunity-organization">
          {opportunity.organization}
        </p>

        <div className="opportunity-tags">
          <span>{opportunity.type}</span>
          <span>{opportunity.field}</span>
          <span>{opportunity.location}</span>
        </div>
      </header>

      <div className="opportunity-details-layout">
        <section className="opportunity-details-content">
          <article>
            <h2>About this opportunity</h2>
            <p>{opportunity.about}</p>
          </article>

          <article>
            <h2>What you’ll do</h2>

            <ul>
              {opportunity.activities.map((activity, index) => (
                <li key={index}>{activity}</li>
              ))}
            </ul>
          </article>

          <article>
            <h2>What you’ll need</h2>

            <ul>
              {opportunity.requirements.map((requirement, index) => (
                <li key={index}>{requirement}</li>
              ))}
            </ul>
          </article>
        </section>

        <aside className="opportunity-details-sidebar">
          <h2>Opportunity summary</h2>

          <p>
            <strong>Type:</strong> {opportunity.type}
          </p>

          <p>
            <strong>Location:</strong> {opportunity.location}
          </p>

          <p>
            <strong>Field:</strong> {opportunity.field}
          </p>

          <p>
            <strong>Deadline:</strong> To be announced
          </p>

          <button
            type="button"
            className="opportunity-apply-button"
            onClick={() => navigate(`/application-form?id=${opportunity.database}&opportunity=${encodeURIComponent(opportunity.title)}`)}
          >
            {opportunity.type === "Program" ? "Join Now" : "Apply Now"}
          </button>

          <p className="opportunity-note">
            {opportunity.note}
          </p>
        </aside>
      </div>
    </main>
  );
}

export default OpportunityDetails;