import students from '../../data/students'

const StudentsList = (props) => {
    return (
        <div>
            <ul style={{listStyle: "none"}}>
                {students.map(student => (
                    <li key={student.id}>
                        {student.id} | {student.name} - {student.grade}
                    </li>
                ))}
            </ul>
        </div>
    )
 };

 export default StudentsList;