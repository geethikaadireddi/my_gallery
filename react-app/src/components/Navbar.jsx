import { Link } from "react-router-dom";
import homeImg from "../assets/puri9.jpg";
import galleryImg from "../assets/sf1.jpg";
import puriImg from "../assets/puri7.jpg";
import kolkataImg from "../assets/kolkata2.jpg";

function Navbar() {
  return (
    <div className="navbar">

      <Link to="/" className="nav-item">
        <img src={homeImg} alt="home" />
        <p>Home</p>
      </Link>

      <Link to="/about" className="nav-item">
        <img src={galleryImg} alt="about" />
        <p>Gallery</p>
      </Link>

      <Link to="/puri" className="nav-item">
        <img src={puriImg} alt="puri" />
        <p>Puri</p>
      </Link>

      <Link to="/kolkata" className="nav-item">
        <img src={kolkataImg} alt="kolkata" />
        <p>Kolkata</p>
      </Link>

    </div>
  );
}

export default Navbar;