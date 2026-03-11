import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <Link to="/">Home</Link> |{" "}
      <Link to="/about">Gallery</Link>
    </nav>
  );
}

export default Navbar;
