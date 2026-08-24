
function SearchBar({ searchTerm, onSearch, onSearchSubmit }) {
  const suggestions = ["Laptop", "Smartphone", "Gaming PC", "Camera", "Smartwatch", "Drone"];


function SearchBar({ searchTerm, onSearch, onSearchSubmit }) {
  const suggestions = ["Laptop", "Smartphone", "Gaming PC", "Camera", "Smartwatch", "Drone"];

  // updates the search text as soon as the user types
  function handleChange(event) {
    onSearch(event.target.value);
  }


  // Searches when enter is pressed or search button is clicked
  function handleSubmit(event) {
    event.preventDefault();
    if (onSearchSubmit) {
      onSearchSubmit(searchTerm);
    }
  }


  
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


      {/* suggestion buttons */}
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
