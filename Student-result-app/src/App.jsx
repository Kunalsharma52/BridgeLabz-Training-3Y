import { useState } from "react";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import StudentDetails from "./components/StudentDetails";
import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
} from "./services/studentService";

function App() {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [view, setView] = useState("list"); // "list" | "form" | "details"
  const [loading, setLoading] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState("");

  // READ - runs only when a button is clicked
  const loadStudents = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getStudents();
      setStudents(data);
      setLoaded(true);
    } catch (err) {
      setError(
        "Could not reach JSON Server. Start it with: npm run server (port 3001)."
      );
    } finally {
      setLoading(false);
    }
  };

  // Navigation helpers
  const showList = () => {
    setSelectedStudent(null);
    setView("list");
  };

  const handleAddClick = () => {
    setSelectedStudent(null);
    setView("form");
  };

  const handleEditClick = (student) => {
    setSelectedStudent(student);
    setView("form");
  };

  const handleViewClick = (student) => {
    setSelectedStudent(student);
    setView("details");
  };

  // CREATE + UPDATE - runs when the form is submitted
  const handleSave = async (data) => {
    try {
      if (selectedStudent) {
        await updateStudent(selectedStudent.id, data);
        alert("Student updated successfully.");
      } else {
        await addStudent(data);
        alert("Student added successfully.");
      }
      showList();
      loadStudents(); // refresh the table (same as pressing "Load Students")
    } catch (err) {
      alert("Could not save the student. Is JSON Server running?");
    }
  };

  // DELETE - runs when Delete is clicked
  const handleDelete = async (student) => {
    const sure = window.confirm('Delete "' + student.name + '"?');
    if (!sure) return;
    try {
      await deleteStudent(student.id);
      alert("Student deleted.");
      showList();
      loadStudents();
    } catch (err) {
      alert("Could not delete the student. Is JSON Server running?");
    }
  };

  return (
    <div className="app">
      <header className="topbar">
        <div className="topbar-inner">
          <h1 className="brand">Student Results</h1>
          <p className="brand-sub">Marks, grades and sections in one place</p>
        </div>
      </header>

      <main className="main">
        {view === "list" && (
          <StudentList
            students={students}
            loaded={loaded}
            loading={loading}
            error={error}
            onLoad={loadStudents}
            onAdd={handleAddClick}
            onEdit={handleEditClick}
            onDelete={handleDelete}
            onView={handleViewClick}
          />
        )}

        {view === "form" && (
          <StudentForm
            key={selectedStudent ? selectedStudent.id : "new"}
            student={selectedStudent}
            onSave={handleSave}
            onCancel={showList}
          />
        )}

        {view === "details" && selectedStudent && (
          <StudentDetails
            student={selectedStudent}
            onBack={showList}
            onEdit={() => handleEditClick(selectedStudent)}
          />
        )}
      </main>
    </div>
  );
}

export default App;
