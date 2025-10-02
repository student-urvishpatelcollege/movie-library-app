import React, { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "./components/firebase";

import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import MovieList from "./components/MovieList/MovieList";
import Login from "./components/Navbar/Login";
import Signup from "./components/Navbar/Signup";
import Fire from "./assets/fire.png";
import Star from "./assets/glowing-star.png";
import Party from "./assets/partying-face.png";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Search from "./components/Search/Search";



const App = () => {
  const [user, setUser] = useState(null);
  const [showSignup, setShowSignup] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);



  if (!user) {
    return showSignup ? (
      <Signup
        onSignup={() => setShowSignup(false)}
        switchToLogin={() => setShowSignup(false)}
      />
    ) : (
      <Login
        onLogin={() => { }}
        switchToSignup={() => setShowSignup(true)}
      />
    );
  }

  return (
    <Router>
      {!user ? (
        showSignup ? (
          <Signup switchToLogin={() => setShowSignup(false)} />
        ) : (
          <Login switchToSignup={() => setShowSignup(true)} />
        )
      ) : (
        <div className="app">
          <Navbar />
          <Routes>
            <Route path="/" element={
              <>
                <MovieList type="popular" title="Popular" emoji={Fire} />
                <MovieList type="top_rated" title="Top Rated" emoji={Star} />
                <MovieList type="upcoming" title="Upcoming" emoji={Party} />
              </>
            } />
            <Route path="/" element={<Navbar />} />
            <Route path="/search" element={<Search />} />
          </Routes>
        </div>
      )}
    </Router>
  );
};

export default App;
