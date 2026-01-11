import { useContext } from "react";
import { StudentContext } from "../context/StudentContext";
import students from "../data/students";

export default function StudentList() {
  const { favourites, addToFavourite } = useContext(StudentContext);

  const isFavourite = (id) => {
    return favourites.some((s) => s.id === id);
  };

  return (
    <div className="page">
      <h2>Student List</h2>
      {students.map((student) => (
        <div className="card" key={student.id}>
          <p><b>Name:</b> {student.name}</p>
          <p><b>Roll No:</b> {student.roll}</p>
          <button
            onClick={() => addToFavourite(student)}
            disabled={isFavourite(student.id)}
          >
            {isFavourite(student.id) ? "Already in Favourite" : "Add to Favourite"}
          </button>
        </div>
      ))}
    </div>
  );
}
