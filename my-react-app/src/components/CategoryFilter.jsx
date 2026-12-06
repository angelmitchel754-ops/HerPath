import "./CategoryFilter.css";

function CategoryFilter({
  categories = ["All", "Technology", "Business", "Education", "Health"],
  selectedCategory = "All",
  onCategoryChange,
}) {
  return (
    <div className="category-filter" aria-label="Filter by category">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          className={`category-filter-button ${
            selectedCategory === category ? "active" : ""
          }`}
          aria-pressed={selectedCategory === category}
          onClick={() => onCategoryChange?.(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;