
import { useState } from 'react';
import './App.css';
import Header from './components/Header';
import StudentList from './components/StudentList';

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Rahul", course: "React" },
    { id: 2, name: "Priya", course: "Python" },
    { id: 3, name: "Amit", course: "Node.js" }
  ]);

  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [editId, setEditId] = useState(null);

  // Add or Update student
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId !== null) {
      const updatedStudents = students.map((student) =>
        student.id === editId
          ? { ...student, name: name, course: course }
          : student
      );

      setStudents(updatedStudents);
      setEditId(null);
    } else {
      const newStudent = {
        id: Date.now(),
        name: name,
        course: course
      };

      setStudents([...students, newStudent]);
    }

    setName("");
    setCourse("");
  };

  // Edit student
  const handleEdit = (student) => {
    setEditId(student.id);
    setName(student.name);
    setCourse(student.course);
  };

  // Delete student
  const handleDelete = (id) => {
    const updatedStudents = students.filter(
      (student) => student.id !== id
    );

    setStudents(updatedStudents);
  };

  return (
    <div>
      <Header />

      <h2>Student Management System</h2>

      <h3>Add / Edit Student</h3>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter student name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="text"
          placeholder="Enter course name"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          required
        />

        <br /><br />

        <button type="submit">
          {editId !== null ? "Update Student" : "Add Student"}
        </button>

        {editId !== null && (
          <button
            type="button"
            onClick={() => {
              setEditId(null);
              setName("");
              setCourse("");
            }}
          >
            Cancel
          </button>
        )}
      </form>

      <hr />

      <StudentList
        students={students}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default App;
