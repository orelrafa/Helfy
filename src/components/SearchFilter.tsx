function SearchFilter({ searchQuery, onSearchChange }) {
  return (
    <div className="search-bar">
      <input
        id="search-query"
        type="text"
        name="search-query"
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search for products..."
      />
    </div>
  );
}

export default SearchFilter;
