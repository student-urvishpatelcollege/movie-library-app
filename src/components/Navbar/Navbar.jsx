import React from "react";
import "./Navbar.css";
import Fire from "../../assets/fire.png";
import Star from "../../assets/glowing-star.png";
import Party from "../../assets/partying-face.png";
import { auth } from "../firebase";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        signOut(auth)
            .then(() => {
                console.log("Logged out successfully");
                window.location.reload();
            })
            .catch((error) => {
                console.error("Logout error:", error);
            });
    };

    const handleOpenSearch = () => {
        navigate("/search");
    };

    return (
        <nav className="navbar">
            <h1>MovieTime</h1>

            <div className="navbar_links">
                <a href="#popular">
                    Popular <img src={Fire} alt="fire emoji" className="navbar_emoji" />
                </a>
                <a href="#top_rated">
                    Top Rated <img src={Star} alt="star emoji" className="navbar_emoji" />
                </a>
                <a href="#upcoming">
                    Upcoming <img src={Party} alt="party emoji" className="navbar_emoji" />
                </a>
            </div>

            <button className="search-btn" onClick={handleOpenSearch}>
                Search
            </button>

            <button className="logout-btn" onClick={handleLogout}>
                Logout
            </button>
        </nav>
    );
};

export default Navbar;
