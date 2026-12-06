import { useState } from "react";

function StudentList({
  students,
  loaded,
  loading,
  error,
  onLoad,
  onAdd,
  onEdit,
  onDelete,
  onView,
}) {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("id");

  // Search + sort (extra features)
  const visible = students
    .filter((s) =>
      (s.name + " " + s.section)
        .toLowerCase()
        .includes(search.trim().toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name);
      if (sortBy === "marks") return b.marks - a.marks;
      return a.id - b.id;
    });

  const total = students.length;
  const average = total
    ? Math.round(students.reduce((sum, s) => sum + Number(s.marks), 0) / total)
    : 0;
  const passed = students.filter((s) => s.grade !== "F").length;

  return (
    <section>
      <div className="toolbar">
        <div className="toolbar-actions">
          <button className="btn btn-primary" onClick={onLoad} disabled={loading}>
            {loading ? "Loading..." : "Load Students"}
          </button>
          <button className="btn btn-dark" onClick={onAdd}>
            Add Student
          </button>
        </div>
        {loaded && (
          <div className="toolbar-filters">
            <input
              className="input"
              type="search"
              placeholder="Search by name or section"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search students"
            />
            <select
              className="input"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort students"
            >
              <option value="id">Sort: Added order</option>
              <option value="name">Sort: Name (A-Z)</option>
              <option value="marks">Sort: Highest marks</option>
            </select>
          </div>
        )}
      </div>

      {error && <div className="notice notice-error">{error}</div>}

      {!loaded && !error && (
        <div className="empty">
          <h2>No students on screen yet</h2>
          <p>Press Load Students to fetch the list from JSON Server.</p>
        </div>
      )}

      {loaded && (
        <>
          <div className="stats">
            <div className="stat">
              <span className="stat-value">{total}</span>
              <span className="stat-label">Students</span>
            </div>
            <div className="stat">
              <span className="stat-value">{average}</span>
              <span className="stat-label">Average marks</span>
            </div>
            <div className="stat">
              <span className="stat-value">{passed}</span>
              <span className="stat-label">Passed</span>
            </div>
          </div>

          {visible.length === 0 ? (
            <div className="empty">
              <h2>{total === 0 ? "No students yet" : "No matches"}</h2>
              <p>
                {total === 0
                  ? "Use Add Student to create the first record."
                  : "Try a different name or section."}
              </p>
            </div>
          ) : (
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Section</th>
                    <th className="num">Marks</th>
                    <th>Grade</th>
                    <th className="actions-col">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {visible.map((s) => (
                    <tr key={s.id}>
                      <td data-label="Name" className="cell-name">{s.name}</td>
                      <td data-label="Section">{s.section}</td>
                      <td data-label="Marks" className="num">{s.marks}</td>
                      <td data-label="Grade">
                        <span className={"grade grade-" + s.grade}>{s.grade}</span>
                      </td>
                      <td data-label="Actions" className="actions">
                        <button className="btn btn-small btn-ghost" onClick={() => onView(s)}>
                          View
                        </button>
                        <button className="btn btn-small btn-ghost" onClick={() => onEdit(s)}>
                          Edit
                        </button>
                        <button className="btn btn-small btn-danger" onClick={() => onDelete(s)}>
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default StudentList;
