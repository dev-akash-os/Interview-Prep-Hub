
export default function SearchBar({search,setSearch}) {
  return (

<div className="mb-3">
    <label className="form-label fw-semibold">
        Search Questions
    </label>

    <div className="input-group">
         <span className="input-group-text">
        <i className="bi bi-search"></i>
    </span>
    <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="form-control"
        placeholder="Search questions..."
    />
    </div>
</div>

  )
}
