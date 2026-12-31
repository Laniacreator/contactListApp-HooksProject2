import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";

function SearchBar({ search, setSearch, sortOrder, setSortOrder }) {
  const toggleSort = () => {
    setSortOrder(sortOrder === "asc" ? "desc" : "asc");
  };

  return (
    <div className="search-container">
      <Form.Control
        type="text"
        placeholder="Search contacts by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <Button variant="outline-primary" onClick={toggleSort}>
        Sort: {sortOrder === "asc" ? "A - Z ↑" : "Z - A ↓"}
      </Button>
    </div>
  );
}

export default SearchBar;
