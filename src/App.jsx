import { Routes, Route, Link } from "react-router-dom";
import StudentList from "./pages/StudentList";
import FavouriteStudents from "./pages/FavouriteStudents";

export default function App() {
  return (
    <div>
      <nav className="navbar">
        <Link to="/">Students</Link>
        <Link to="/favourites">Favourites</Link>
      </nav>

      <Routes>
        <Route path="/" element={<StudentList />} />
        <Route path="/favourites" element={<FavouriteStudents />} />
      </Routes>
    </div>
  );
}
