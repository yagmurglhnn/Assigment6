export default function FilterForm({ filterText, onFilterTextChange }) {
  return (
    <form className="filter-container" onSubmit={(e) => e.preventDefault()}>
      <input
        type="text"
        className="filter-input"
        placeholder="Filter by title"
        value={filterText}
        onChange={(e) => onFilterTextChange(e.target.value)}
      />
    </form>
  );
}
