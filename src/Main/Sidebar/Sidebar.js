import React, { useState } from "react";
import "./sidebar.css";
import useLoggedInUser from "../../hooks/useLoggedInUser";
import {
  Avatar,
  Divider,
  IconButton,
  ListItemIcon,
  Menu,
  MenuItem,
  Tooltip,
  Typography,
} from "@mui/material";
import Logout from "@mui/icons-material/Logout";
import PersonAdd from "@mui/icons-material/PersonAdd";
import Settings from "@mui/icons-material/Settings";
import Dashboard from "@mui/icons-material/Dashboard";
import MenuBookIcon from "@mui/icons-material/MenuBook";       
import InsightsIcon from "@mui/icons-material/Insights";       
import GroupIcon from "@mui/icons-material/Group";             
import BookmarkIcon from "@mui/icons-material/Bookmark";       
import SportsEsportsIcon from "@mui/icons-material/SportsEsports"; 
import SettingsIcon from "@mui/icons-material/Settings"; 
import useLoggedinuser from "../../hooks/useLoggedInUser"

const Sidebar = ({ handleLogout, user }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const openMenu = Boolean(anchorEl);
  const [loggedinuser] = useLoggedinuser();

  console.log("yah yeh aya ", loggedinuser.name);

  const handleClick = (e) => {
    setAnchorEl(e.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  
   const result = user?.email?.split("@")[0] || "Guest";
  const emailUsername = user?.email?.split("@")[0] || "guest";
  const profileImage =
    loggedinuser?.profilePhoto ||
    user?.photoURL ||
    "https://cdn.pixabay.com/photo/2016/08/08/09/17/avatar-1577900_960_720.png";

  return (
    <aside className="custom-sidebar">
    
      <div className="sidebar-header">
  
     <Tooltip title="Account Menu">
        <div className="profile-card">
          <div className="card-header" onClick={handleClick}>
            <Avatar src={profileImage} sx={{ width: 64, height: 64 }} />
            <div>
             <h4>
                     { loggedinuser?.name ?
                         loggedinuser.name : user && user.displayName
                      }
                      
               </h4>
              <Typography variant="caption" color="text.secondary">
                @{emailUsername}
              </Typography>
            </div>
          </div>
          <Typography variant="body2" className="status-text">
            "Keep pushing forward 🚀"
          </Typography>
          <div className="stats-container">
            <div className="stat-box">
              <Typography variant="h6">120</Typography>
              <Typography variant="caption">Posts</Typography>
            </div>
            <div className="stat-box">
              <Typography variant="h6">450</Typography>
              <Typography variant="caption">Followers</Typography>
            </div>
            <div className="stat-box">
              <Typography variant="h6">180</Typography>
              <Typography variant="caption">Following</Typography>
            </div>
          </div>
        </div>
    </Tooltip>
    </div>

    <div className="sidebar-card features-card wd">
    <ul className="feature-list">
      <li><MenuBookIcon /> Learning</li>
      <li><InsightsIcon /> Insights</li>
      <li><GroupIcon />    Colleagues</li>
      <li><BookmarkIcon /> Bookmarks</li>
      <li>
        <SportsEsportsIcon /> Gaming
      
      </li>
      <li><SettingsIcon /> Settings</li>
    </ul>

    </div>

    <div className="sidebar-card hashtag-card">
      <div className="hashtag-header">
        <span>FOLLOWED HASHTAGS</span>
        <button className="add-button">+</button>
      </div>
      <div className="hashtags">
        {[
          "#work", "#business", "#hr", "#userinterface",
          "#digital", "#userexperience", "#ux", "#ui", "#freelance"
        ].map((tag, i) => (
          <span key={i} className="hashtag">{tag}</span>
        ))}
      </div>
    </div>

      <div className="sidebar-actions">
        <Menu
          anchorEl={anchorEl}
          id="account-menu"
          open={openMenu}
          onClose={handleClose}
          onClick={handleClose}
          PaperProps={{
            elevation: 4,
            sx: {
              borderRadius: 3,
              mt: 1.5,
              minWidth: 260,
              backgroundColor: "#fefefe",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            },
          }}
          transformOrigin={{ horizontal: "right", vertical: "top" }}
          anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
        >
          <MenuItem>
            <Avatar src={profileImage} />
            <div className="menu-user-info">
          
               <h4>
                     { loggedinuser?.name ?
                         loggedinuser.name : user && user.displayName
                      }
               </h4>
              <Typography variant="caption" color="text.secondary">
                @{emailUsername}
              </Typography>
            </div>
          </MenuItem>
          <Divider />
          <MenuItem>
            <ListItemIcon>
              <Dashboard fontSize="small" />
            </ListItemIcon>
            Dashboard
          </MenuItem>
          <MenuItem>
            <ListItemIcon>
              <Settings fontSize="small" />
            </ListItemIcon>
            Settings
          </MenuItem>
          <MenuItem>
            <ListItemIcon>
              <PersonAdd fontSize="small" />
            </ListItemIcon>
            Add account
          </MenuItem>
          <MenuItem onClick={handleLogout}>
            <ListItemIcon>
              <Logout fontSize="small" />
            </ListItemIcon>
            Logout @{emailUsername}
          </MenuItem>
        </Menu>
      </div>

  

    </aside>
  );
};

export default Sidebar;
