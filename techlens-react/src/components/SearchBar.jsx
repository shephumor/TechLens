// SearchBar.jsx
// A controlled input component for searching devices.
// onSearch — updates the text live (for filtering on Explore page)
// onSearchSubmit — called when user presses Enter or clicks the search button,
//                  which navigates to the Explore page with results

function SearchBar({ searchTerm, onSearch, onSearchSubmit }) {
  const suggestions = ["Laptop", "Smartphone", "Gaming PC", "Camera", "Smartwatch", "Drone"];

  // Called every time the user types in the input
  function handleChange(event) {
    onSearch(event.target.value);
  }

  // Called when the form is submitted (Enter key or search button click)
  // Navigates to the Explore page with the current search term
  function handleSubmit(event) {
    event.preventDefault();
    if (onSearchSubmit) {
      onSearchSubmit(searchTerm);
    }
  }

  // Called when a suggestion chip is clicked
  function handleSuggestionClick(suggestion) {
    onSearch(suggestion);
    if (onSearchSubmit) {
      onSearchSubmit(suggestion);
    }
  }

  return (
    <div className="search-container">
      <div className="search-input-wrapper">
        <form className="search-form" onSubmit={handleSubmit}>
          {/* Controlled input: value always reflects the searchTerm state */}
          <input
            type="text"
            className="search-input"
            placeholder="Search a device..."
            value={searchTerm}
            onChange={handleChange}
            autoComplete="off"
          />
          <button type="submit" className="search-btn" aria-label="Search">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>
        </form>
      </div>

      {/* Popular suggestion chips — rendered using .map() */}
      <div className="search-suggestions">
        <span className="suggestion-label">Popular:</span>
        {suggestions.map((suggestion) => (
          <button
            key={suggestion}
            className="suggestion-chip"
            onClick={() => handleSuggestionClick(suggestion)}
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
}

export default SearchBar;
