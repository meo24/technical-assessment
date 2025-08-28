import React, { useContext } from "react";
import { IoStar } from "react-icons/io5";
import { FavesContext } from "./FavesContext";
import "./Faves.css";

export const Faves = ({ setSelectedLocation }) => {
  const { faveplaces } = useContext(FavesContext);

  return (
    <div className="star-symbol">
      <div className="menu-container2">
        <IoStar className="star-icon" />
        <ul className="menu2">
          {faveplaces.map((place, i) => (
            <li 
              key={i} 
              onClick={() => setSelectedLocation(place)}  
              /* diplays the globalised array of the faveplaces array which a allows for all classes to use it*/
            >
              {place}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};


