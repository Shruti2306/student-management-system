function StudentList({ students, onEdit, onDelete }) {
  return (
    <div>
      <h2>Student List ({students.length})</h2>

      {students.map((student) => (
        <div key={student.id}>
          <h3>{student.name}</h3>
          <p>{student.course}</p>

          <button onClick={() => onEdit(student)}>
            Edit
          </button>

          <button onClick={() => onDelete(student.id)}>
            Delete
          </button>

          <hr />
        </div>
      ))}
    </div>
  );
}

export default StudentList;