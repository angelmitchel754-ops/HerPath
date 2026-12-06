import { useState } from "react";
import { useNavigate } from "react-router-dom";

import ResourceCard from "../components/ResourceCard";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";

import "./Resources.css";

const resources = [
  {
    id: 1,
    category: "Career",
    title: "Building Your CV",
    description:
      "Learn how to present your skills, education, and experience clearly.",
    level: "Beginner",
  },
  {
    id: 2,
    category: "Learning",
    title: "Digital Skills",
    description:
      "Explore useful digital skills and ideas for learning independently.",
    level: "Beginner",
  },
  {
    id: 3,
    category: "Personal Growth",
    title: "Preparing for Interviews",
    description:
      "Get ready to introduce yourself and answer common interview questions.",
    level: "Intermediate",
  },
];

function Resources() {
  const navigate = useNavigate();

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const categories = [
    "All",
    "Career",
    "Learning",
    "Personal Growth",
  ];

  const filteredResources = resources.filter((resource) => {
    const matchesCategory =
      selectedCategory === "All" ||
      resource.category === selectedCategory;

    const matchesSearch = [
      resource.title,
      resource.category,
      resource.description,
    ]
      .join(" ")
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <section className="resources-page">
      <header className="resources-hero">
        <p className="eyebrow">Learn and grow</p>
        <h1>Resources to help you move forward</h1>
        <p>
          Find practical guides and learning materials to support your
          education, skills, and career journey.
        </p>
      </header>

      <div className="resources-content">
        <h2>Explore resources</h2>

        <SearchBar
          placeholder="Search learning resources..."
          onSearch={setSearchTerm}
        />

        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />

        <div className="resources-grid">
          {filteredResources.length > 0 ? (
            filteredResources.map((resource) => (
              <ResourceCard
                key={resource.id}
                title={resource.title}
                category={resource.category}
                description={resource.description}
                level={resource.level}
                onViewDetails={() =>
                  navigate(`/resource-details/${resource.id}`)
                }
              />
            ))
          ) : (
            <p className="no-resources">
              No resources found. Try another search.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

export default Resources;