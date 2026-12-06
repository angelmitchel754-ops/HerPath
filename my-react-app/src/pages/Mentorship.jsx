import { useState } from "react";
import { useNavigate } from "react-router-dom";

import MentorCard from "../components/MentorCard";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";

import "./Mentorship.css";

const mentors = [
  {
    id: 1,
    name: "Career Mentors",
    role: "Career planning",
    expertise: "Career guidance",
    description:
      "Get guidance on exploring career paths, setting goals, and preparing for work.",
  },
  {
    id: 2,
    name: "Education Mentors",
    role: "Education",
    expertise: "Scholarships and learning",
    description:
      "Get support with education planning, scholarship searches, and learning goals.",
  },
  {
    id: 3,
    name: "Technology Mentors",
    role: "Digital skills",
    expertise: "Technology",
    description:
      "Explore technology careers and learn how to build practical digital skills.",
  },
];

function Mentorship() {
  const navigate = useNavigate();

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const categories = [
    "All",
    "Career planning",
    "Education",
    "Digital skills",
  ];

  const filteredMentors = mentors.filter((mentor) => {
    const matchesCategory =
      selectedCategory === "All" ||
      mentor.role === selectedCategory;

    const matchesSearch = [
      mentor.name,
      mentor.role,
      mentor.description,
      mentor.expertise,
    ]
      .join(" ")
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <section className="mentorship-page">
      <header className="mentorship-hero">
        <p className="eyebrow">Learn with guidance</p>
        <h1>Guidance for your journey</h1>
        <p>
          Mentorship can help you explore your goals, learn from others, and
          take your next step with confidence.
        </p>
      </header>

      <div className="mentorship-content">
        <h2>Explore mentorship areas</h2>

        <SearchBar
          placeholder="Search mentors..."
          onSearch={setSearchTerm}
        />

        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />

        <div className="mentorship-grid">
          {filteredMentors.length > 0 ? (
            filteredMentors.map((mentor) => (
              <MentorCard
                key={mentor.id}
                name={mentor.name}
                role={mentor.role}
                expertise={mentor.expertise}
                onViewDetails={() =>
                  navigate(`/mentor-details/${mentor.id}`)
                }
              />
            ))
          ) : (
            <p className="no-mentors">
              No mentors found. Try another search.
            </p>
          )}
        </div>

        <p className="mentorship-note">
          Mentor profiles and booking are available!
        </p>
      </div>
    </section>
  );
}

export default Mentorship;