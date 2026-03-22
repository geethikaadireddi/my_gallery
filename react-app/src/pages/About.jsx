 
import { useState, useEffect } from "react";

import photo2 from "../assets/sf1.jpg?w=800&format=webp&quality=70";
import photo3 from "../assets/nrml2.jpg?w=800&format=webp&quality=70";
import photo4 from "../assets/bday1.jpg?w=800&format=webp&quality=70";
import photo5 from "../assets/bday2.jpg?w=800&format=webp&quality=70";
import photo6 from "../assets/sf2.jpg?w=800&format=webp&quality=70";
import photo7 from "../assets/diwali2.jpg?w=800&format=webp&quality=70";
import photo8 from "../assets/inter1.jpg?w=800&format=webp&quality=70";
import photo9 from "../assets/puri1.jpg?w=800&format=webp&quality=70";
import photo10 from "../assets/inter2.jpg?w=800&format=webp&quality=70";
import photo11 from "../assets/inter3.jpg?w=800&format=webp&quality=70";
import photo12 from "../assets/kgp1.jpg?w=800&format=webp&quality=70";
import photo13 from "../assets/kgp2.jpg?w=800&format=webp&quality=70";
import photo14 from "../assets/kgp3.jpg?w=800&format=webp&quality=70";
import photo15 from "../assets/kgp4.jpg?w=800&format=webp&quality=70";
import photo16 from "../assets/kgp5.jpg?w=800&format=webp&quality=70";
import photo17 from "../assets/kgp6.jpg?w=800&format=webp&quality=70";
import photo18 from "../assets/kgp7.jpg?w=800&format=webp&quality=70";
import photo19 from "../assets/kolkata1.jpg?w=800&format=webp&quality=70";
import photo20 from "../assets/nrml1.jpg?w=800&format=webp&quality=70";
import photo21 from "../assets/nrml3.jpg?w=800&format=webp&quality=70";
import photo22 from "../assets/nrml4.jpg?w=800&format=webp&quality=70";
import photo23 from "../assets/nrml5.jpg?w=800&format=webp&quality=70";
import photo24 from "../assets/nrml6.jpg?w=800&format=webp&quality=70";
import photo25 from "../assets/nrml7.jpg?w=800&format=webp&quality=70";
import photo26 from "../assets/nrml8.jpg?w=800&format=webp&quality=70";
import photo27 from "../assets/nrml9.jpg?w=800&format=webp&quality=70";
import photo28 from "../assets/sf3.jpg?w=800&format=webp&quality=70";
import photo29 from "../assets/puri2.jpg?w=800&format=webp&quality=70";
import photo30 from "../assets/puri3.jpg?w=800&format=webp&quality=70";


function About() {

  const photos = [
    photo2, photo9, photo4, photo18,
    photo6, photo7, photo8, photo3, photo15,
    photo11, photo22, photo13, photo14, photo19,
    photo26, photo17, photo5, photo10, photo20,
    photo16, photo12, photo23, photo24,
    photo21, photo27, photo28, photo29, photo30
  ];

  const [selectedIndex, setSelectedIndex] = useState(null);

  const nextImage = () => {
    setSelectedIndex((prev) => (prev + 1) % photos.length);
  };

  const prevImage = () => {
    setSelectedIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  // Keyboard Navigation
  useEffect(() => {

    const handleKeyDown = (event) => {

      if (selectedIndex === null) return;

      if (event.key === "ArrowRight") {
        nextImage();
      }

      if (event.key === "ArrowLeft") {
        prevImage();
      }

      if (event.key === "Escape") {
        setSelectedIndex(null);
      }

    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };

  }, [selectedIndex]);

  return (
    <div className="gallery">

      <h1 className="mygallery">My Gallery</h1>
      <p className="line">________________________________________</p>
      <p className="favorites">Collection of all my Favoritesssss!</p>

      <div className="photo-grid">
        {photos.map((photo, index) => (
          <div className="photo-card" key={index}>
            <img
              src={photo}
              alt="gallery"
              onClick={() => setSelectedIndex(index)}
            />
          </div>
        ))}
      </div>

      {selectedIndex !== null && (
        <div
          className="lightbox"
          onClick={() => setSelectedIndex(null)}
        >

          <button
            className="prev"
            onClick={(e) => {
              e.stopPropagation();
              prevImage();
            }}
          >
            ←
          </button>

          <img
            src={photos[selectedIndex]}
            alt="full"
            onClick={(e) => e.stopPropagation()}
          />

          <button
            className="next"
            onClick={(e) => {
              e.stopPropagation();
              nextImage();
            }}
          >
            →
          </button>

          <button
            className="close"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIndex(null);
            }}
          >
            ✕
          </button>

        </div>
      )}

    </div>
  );
}

export default About;