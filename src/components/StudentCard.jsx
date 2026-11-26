function StudentCard({student,onDelete,onEdit}){
    return (
        <div className="student-card">
            <div className="student-info">
                <div className="student-avatar">
                     {student.name.charAt(0).toUpperCase()}
                </div>
                <div>
                    <p>{student.name}</p>
                    <p>{student.course}</p>
                </div>
            </div>

            <div className="student-actions">
                <button className="btn-edit" onClick={()=>onEdit(student)}>Edit</button>
            
                <button className="btn-delete" onClick={()=>onDelete(student.id)}>Delete</button>
            </div>
        </div>
    )
}
export default StudentCard