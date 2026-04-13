import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./css/App.css";

import Text from "./components/Text";
import MovieCard from "./components/MovieCard";
import Home from "./pages/Home";
import Favorite from "./pages/Favorites";

import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Favorites from "./pages/Favorites";

import { MovieProvider } from "./Contexts/MovieContext";

function App() {
  return (
    <div>
       <MovieProvider>
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </main>
      </MovieProvider>
    </div>
  );
}

export default App;
