 import { useState, useEffect } from "react";

import photo1 from "../assets/kolkata0.jpg?w=800&format=webp&quality=70";
import photo2 from "../assets/kolkata2.jpg?w=800&format=webp&quality=70";
import photo3 from "../assets/kolkata3.jpg?w=800&format=webp&quality=70";
import photo4 from "../assets/kolkata4.jpg?w=800&format=webp&quality=70";
import photo5 from "../assets/kolkata5.jpg?w=800&format=webp&quality=70";
import photo6 from "../assets/kolkata6.jpg?w=800&format=webp&quality=70";
import photo7 from "../assets/kolkata7.jpg?w=800&format=webp&quality=70";
import photo8 from "../assets/kolkata16.jpg?w=800&format=webp&quality=70";
import photo9 from "../assets/kolkata9.jpg?w=800&format=webp&quality=70";
import photo10 from "../assets/kolkata18.jpg?w=800&format=webp&quality=70";
import photo11 from "../assets/kolkata11.jpg?w=800&format=webp&quality=70";
import photo12 from "../assets/kolkata12.jpg?w=800&format=webp&quality=70";
import photo13 from "../assets/kolkata10.jpg?w=800&format=webp&quality=70";
import photo14 from "../assets/kolkata14.jpg?w=800&format=webp&quality=70";
import photo15 from "../assets/kolkata8.jpg?w=800&format=webp&quality=70";
import photo16 from "../assets/kolkata15.jpg?w=800&format=webp&quality=70";
import photo17 from "../assets/kolkata17.jpg?w=800&format=webp&quality=70";
import photo18 from "../assets/kolkata13.jpg?w=800&format=webp&quality=70";
import photo19 from "../assets/kolkata19.jpg?w=800&format=webp&quality=70";
import photo20 from "../assets/kolkata20.jpg?w=800&format=webp&quality=70";
import photo21 from "../assets/kolkata21.jpg?w=800&format=webp&quality=70";



 function Kolkata() {
 
   const photos = [
     photo1, photo2, photo3, photo4, photo5,
     photo6, photo7, photo8, photo9, photo10,
     photo11, photo12, photo13, photo14, photo15,
     photo16, photo17, photo18, photo19, photo20,
     photo21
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
 
       <h1 className="mygallery">KOLKATA!!!</h1>
       <p className="line">_____________________________________</p>
       <p className="favorites">Collection of all my Favoritesssss</p>
 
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
 
 export default Kolkata;