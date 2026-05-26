function SearchBar({ city, setCity }) {
  return (
    <input
      type="text"
      placeholder="Enter city..."
      value={city}
      onChange={(e) => setCity(e.target.value)}
    />
  );
}

export default SearchBar;