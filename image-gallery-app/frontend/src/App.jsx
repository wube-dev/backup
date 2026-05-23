import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import AddImage from "./Pages/AddImage";
import Gallery from "./Pages/Gallary";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="navbar">
        <Link to="/">Add Image</Link>
        <Link to="/gallery">Gallery</Link>
      </div>
      <Routes>
        <Route path="/" element={<AddImage />} />
        <Route path="/gallery" element={<Gallery />} />
      </Routes>
    </Router>
  );
}

export default App;
