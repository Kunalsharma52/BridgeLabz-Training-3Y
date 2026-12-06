import { useState } from "react";

const GRADES = ["A", "B", "C", "D", "F"];

// Suggests a grade from marks (out of 100). The user can still change it.
function gradeFromMarks(marks) {
  const m = Number(marks);
  if (marks === "" || Number.isNaN(m)) return "";
  if (m >= 85) return "A";
  if (m >= 70) return "B";
  if (m >= 55) return "C";
  if (m >= 40) return "D";
  return "F";
}

// Used for both Add and Edit. If `student` is null, it is an Add form.
function StudentForm({ student, onSave, onCancel }) {
  const isEdit = Boolean(student);

  const [form, setForm] = useState({
    name: student ? student.name : "",
    section: student ? student.section : "",
    marks: student ? String(student.marks) : "",
    grade: student ? student.grade : "",
  });
  const [gradeChanged, setGradeChanged] = useState(isEdit);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    const next = { ...form, [name]: value };

    if (name === "marks" && !gradeChanged) {
      next.grade = gradeFromMarks(value); // suggest a grade until the user picks one
    }
    if (name === "grade") setGradeChanged(true);

    setForm(next);
  };

  const validate = () => {
    const found = {};
    if (!form.name.trim()) found.name = "Enter the student's name.";
    if (!form.section.trim()) found.section = "Enter a section, for example A.";
    const marks = Number(form.marks);
    if (form.marks === "" || Number.isNaN(marks) || marks < 0 || marks > 100) {
      found.marks = "Marks must be a number from 0 to 100.";
    }
    if (!form.grade) found.grade = "Choose a grade.";
    return found;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    onSave({
      name: form.name.trim(),
      section: form.section.trim().toUpperCase(),
      marks: Number(form.marks),
      grade: form.grade,
    });
  };

  return (
    <section className="panel form-panel">
      <h2 className="panel-title">{isEdit ? "Edit student" : "Add student"}</h2>

      <form onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            className={"input" + (errors.name ? " input-error" : "")}
            value={form.name}
            onChange={handleChange}
            placeholder="e.g. Aarav Mehta"
          />
          {errors.name && <p className="error-text">{errors.name}</p>}
        </div>

        <div className="field-row">
          <div className="field">
            <label htmlFor="section">Section</label>
            <input
              id="section"
              name="section"
              className={"input" + (errors.section ? " input-error" : "")}
              value={form.section}
              onChange={handleChange}
              placeholder="A"
              maxLength={3}
            />
            {errors.section && <p className="error-text">{errors.section}</p>}
          </div>

          <div className="field">
            <label htmlFor="marks">Marks (0-100)</label>
            <input
              id="marks"
              name="marks"
              type="number"
              min="0"
              max="100"
              className={"input" + (errors.marks ? " input-error" : "")}
              value={form.marks}
              onChange={handleChange}
              placeholder="85"
            />
            {errors.marks && <p className="error-text">{errors.marks}</p>}
          </div>

          <div className="field">
            <label htmlFor="grade">Grade</label>
            <select
              id="grade"
              name="grade"
              className={"input" + (errors.grade ? " input-error" : "")}
              value={form.grade}
              onChange={handleChange}
            >
              <option value="">Select</option>
              {GRADES.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
            {errors.grade && <p className="error-text">{errors.grade}</p>}
          </div>
        </div>

        <p className="hint">The grade fills in from the marks. You can change it.</p>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {isEdit ? "Save changes" : "Add student"}
          </button>
          <button type="button" className="btn btn-ghost" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
}

export default StudentForm;
