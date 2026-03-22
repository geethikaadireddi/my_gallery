import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Puri from "./pages/Puri";
import Kolkata from "./pages/Kolkata";
import Navbar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>
     <Navbar />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/puri" element={<Puri />} />
      <Route path="/kolkata" element={<Kolkata />} />
    </Routes>
    </BrowserRouter>
  );
}

export default App;