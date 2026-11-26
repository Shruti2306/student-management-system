
import { useState } from 'react';
import SearchBar from './SearchBar';
import StudentCard from './StudentCard';


function StudentList() {

  // Student data
  const [students, setStudents] = useState([
    { id: 1, name: "Rahul", course: "React" },
    { id: 2, name: "Priya", course: "Python" },
    { id: 3, name: "Amit", course: "Node.js" }
  ]);

  // Form data
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [searchTerm,setSearchTerm]= useState("")

  // Track which student is being edited
  const [editId, setEditId] = useState(null);

  //filter list - search bar
  const filteredstudents = students.filter((student)=>{
    return(
        student.name.toLocaleLowerCase().includes(searchTerm.toLocaleLowerCase()) ||
        student.course.toLocaleLowerCase().includes(searchTerm.toLocaleLowerCase())
    )
  })

  // Add or Update student
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId !== null) {

      // Update existing student
      const updatedStudents = students.map((student) =>
        student.id === editId
          ? { ...student, name: name, course: course }
          : student
      );

      setStudents(updatedStudents);
      setEditId(null);

    } else {

      // Add new student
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

  // Cancel editing
  const handleCancel = () => {
    setEditId(null);
    setName("");
    setCourse("");
  };

  
return (
  <div className="student-container">

    <SearchBar searchTerm={searchTerm} onSearch={setSearchTerm}/>
    <div className="form-card">
      <h2>{editId !== null ? "Edit Student" : "Add New Student"}</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Student Name</label>
          <input
            type="text"
            placeholder="Enter student name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Course</label>
          <input
            type="text"
            placeholder="Enter course name"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
            required
          />
        </div>

        <div className="form-buttons">
          <button type="submit" className="btn-primary">
            {editId !== null ? "Update Student" : "Add Student"}
          </button>

          {editId !== null && (
            <button
              type="button"
              className="btn-secondary"
              onClick={handleCancel}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>

    <div className="list-section">
      <div className="list-heading">
        <h2>Student List</h2>
        <span className="student-count">{students.length} Students</span>
      </div>

      <div className="student-grid">
        {filteredstudents.length > 0 ?
            (
                filteredstudents.map((student) => (
                // 
                <StudentCard
                key={student.id}
                student={student}
                onEdit={handleEdit}
                onDelete={handleDelete}/>
                ))
            )
            :(
                <p className="no-results"> No records found</p>
            )
        }
      </div>
    </div>

  </div>
);

}

export default StudentList;
