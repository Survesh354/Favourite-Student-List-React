import { createContext, useState } from "react";

export const StudentContext = createContext();

export function StudentContextProvider({ children }) {
  const [favourites, setFavourites] = useState([]);

  const addToFavourite = (student) => {
    setFavourites([...favourites, student]);
  };

  const removeFromFavourite = (id) => {
    setFavourites(favourites.filter((s) => s.id !== id));
  };

  return (
    <StudentContext.Provider
      value={{ favourites, addToFavourite, removeFromFavourite }}
    >
      {children}
    </StudentContext.Provider>
  );
}
