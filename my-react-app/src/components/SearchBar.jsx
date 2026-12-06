import { useState } from "react";
import "./SearchBar.css";

function SearchBar({
  placeholder = "Search opportunities, resources...",
  onSearch,
}) {
  const [searchTerm, setSearchTerm] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch?.(searchTerm.trim());
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <span className="search-icon" aria-hidden="true">
        🔍
      </span>

      <input
        type="search"
        placeholder={placeholder}
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        aria-label="Search HerPath"
      />

      <button type="submit">Search</button>
    </form>
  );
}

export default SearchBar;