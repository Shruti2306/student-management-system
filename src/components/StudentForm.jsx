function StudentForm({name,course,onNameChange,onCourseChange,isEditing,onCancel,onSubmit}) {
  return (
    <div className="form-card">
      <h2>{isEditing ? "Edit Student":"Add Student"}</h2>

      <form onSubmit={onSubmit}>
        <div className="form-group">
          <label>Student Name</label>
          <input
            type="text"
            placeholder="Enter student name"
            value={name}
            onChange={(e)=>onNameChange(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Course</label>
          <input
            type="text"
            placeholder="Enter course"
            value={course}
            onChange={(e)=>onCourseChange(e.target.value)}
          />
        </div>

        <div className="form-buttons">
            <button type="submit" className="btn-primary">
                {isEditing ? "Edit Student" : "Add Student"}
            </button>

            {isEditing && (
                <button
                type="submit"
                className="btn-secondary"
                onClick={onCancel}
                >Cancel</button>
            )}
        </div>
      </form>
    </div>
  );
}

export default StudentForm;