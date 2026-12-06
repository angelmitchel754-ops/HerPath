import { useState } from "react";
import { useNavigate } from "react-router-dom";

import OpportunityCard from "../components/OpportunityCard";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import LoadingSpinner from "../components/LoadingSpinner";

import "./Opportunities.css";

function Opportunities() {
  const navigate = useNavigate();

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);

  const opportunities = [
    {
      id: 1,
      title: "Frontend Development Internship",
      organization: "Tech Solutions",
      type: "Internship",
      location: "Remote",
      category: "Technology",
      description:
        "Gain practical experience building responsive websites.",
    },
    {
      id: 2,
      title: "Digital Marketing Scholarship",
      organization: "Future Skills Foundation",
      type: "Scholarship",
      location: "Nairobi",
      category: "Business",
      description:
        "Develop digital marketing skills through structured learning.",
    },
    {
      id: 3,
      title: "Young Women in STEM Program",
      organization: "STEM Initiative",
      type: "Program",
      location: "Kenya",
      category: "Education",
      description:
        "Explore learning opportunities in science and technology.",
    },
  ];

  const categories = [
    "All",
    "Technology",
    "Business",
    "Education",
  ];

  const filteredOpportunities = opportunities.filter((opportunity) => {
    const matchesCategory =
      selectedCategory === "All" ||
      opportunity.category === selectedCategory;

    const matchesSearch = [
      opportunity.title,
      opportunity.organization,
      opportunity.description,
    ]
      .join(" ")
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <main className="opportunities-page">
      <header className="opportunities-header">
        <p className="opportunities-eyebrow">EXPLORE YOUR POTENTIAL</p>
        <h1>Discover Opportunities</h1>
        <p>
          Find internships, scholarships, programs and opportunities
          that support your growth.
        </p>
      </header>

      <SearchBar
        placeholder="Search opportunities..."
        onSearch={setSearchTerm}
      />

      <section className="opportunities-filters">
        <h2>Browse by category</h2>

        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />
      </section>

      <section className="opportunities-results">
        <h2>Available Opportunities</h2>

        {filteredOpportunities.length > 0 ? (
          <div className="opportunities-grid">
            {filteredOpportunities.map((opportunity) => (
              <OpportunityCard
                key={opportunity.id}
                {...opportunity}
                onViewDetails={() =>
                  navigate(`/opportunity-details/${opportunity.id}`)
                }
              />
            ))}
          </div>
        ) : (
          <p className="no-opportunities">
            No opportunities found. Try another search.
          </p>
        )}
      </section>
    </main>
  );
}

export default Opportunities;