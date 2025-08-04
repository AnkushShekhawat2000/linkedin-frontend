import React from "react";
import "./Header.css";
import logo from "../../image/linkedLogo.svg";
import SearchIcon from "@mui/icons-material/Search";
import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaUserFriends,
  FaBriefcase,
  FaBell,
  FaCommentDots,
  FaUser,
} from "react-icons/fa";

const Header = () => {
  return (
   <header className="header">
  <div className="header-left">
    <img src={logo} alt="LinkedIn Logo" className="logo" />
  </div>

  <div className="header-center">
    <NavLink to="/home" end className={({ isActive }) => `icon-link ${isActive ? "active" : ""}`}>
      <FaHome />
      <span>Home</span>
    </NavLink>

    <NavLink to="/home/explore" className={({ isActive }) => `icon-link ${isActive ? "active" : ""}`}>
      <FaUserFriends />
      <span>Network</span>
    </NavLink>

    <NavLink to="/home/bookmarks" className={({ isActive }) => `icon-link ${isActive ? "active" : ""}`}>
      <FaBriefcase />
      <span>Jobs</span>
    </NavLink>

    <NavLink to="/home/notifications" className={({ isActive }) => `icon-link ${isActive ? "active" : ""}`}>
      <FaBell />
      <span>Alerts</span>
    </NavLink>

    <NavLink to="/home/messages" className={({ isActive }) => `icon-link ${isActive ? "active" : ""}`}>
      <FaCommentDots />
      <span>Messages</span>
    </NavLink>

    <NavLink to="/home/profile" className={({ isActive }) => `icon-link ${isActive ? "active" : ""}`}>
      <FaUser />
      <span>Me</span>
    </NavLink>
  </div>

  <div className="header-right">
    <div className="search-bar">
      <input type="text" placeholder="Search jobs, people, posts..." />
      <button type="submit">
        <SearchIcon/>
      </button>
    </div>
  </div>
</header>
  );
};

export default Header;
