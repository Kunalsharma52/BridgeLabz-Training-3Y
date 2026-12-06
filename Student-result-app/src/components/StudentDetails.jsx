// Read-only result card for one student.
function StudentDetails({ student, onBack, onEdit }) {
  const passed = student.grade !== "F";

  return (
    <section className="panel details">
      <div className="details-head">
        <div>
          <h2 className="details-name">{student.name}</h2>
          <p className="details-section">Section {student.section}</p>
        </div>
        <span className={"grade grade-big grade-" + student.grade}>
          {student.grade}
        </span>
      </div>

      <div className="meter" aria-label={"Marks: " + student.marks + " out of 100"}>
        <div
          className={"meter-fill grade-bg-" + student.grade}
          style={{ width: student.marks + "%" }}
        />
      </div>

      <dl className="detail-grid">
        <div>
          <dt>Marks</dt>
          <dd>{student.marks} / 100</dd>
        </div>
        <div>
          <dt>Grade</dt>
          <dd>{student.grade}</dd>
        </div>
        <div>
          <dt>Section</dt>
          <dd>{student.section}</dd>
        </div>
        <div>
          <dt>Result</dt>
          <dd>{passed ? "Pass" : "Needs improvement"}</dd>
        </div>
      </dl>

      <div className="form-actions">
        <button className="btn btn-primary" onClick={onEdit}>
          Edit student
        </button>
        <button className="btn btn-ghost" onClick={onBack}>
          Back to list
        </button>
      </div>
    </section>
  );
}

export default StudentDetails;
