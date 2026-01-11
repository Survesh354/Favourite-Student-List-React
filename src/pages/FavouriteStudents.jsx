import { useContext } from "react";
import { StudentContext } from "../context/StudentContext";

export default function FavouriteStudents() {
  const { favourites, removeFromFavourite } = useContext(StudentContext);

  return (
    <div className="page">
      <h2>Favourite Students</h2>

      {favourites.length === 0 && <p>No favourite students added yet.</p>}

      {favourites.map((student) => (
        <div className="card" key={student.id}>
          <p><b>Name:</b> {student.name}</p>
          <p><b>Roll No:</b> {student.roll}</p>
          <button className="remove" onClick={() => removeFromFavourite(student.id)}>
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}
