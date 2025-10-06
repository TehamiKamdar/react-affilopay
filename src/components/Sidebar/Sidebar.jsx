import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // 👈 add this
import "./Sidebar.css";

export default function Sidebar() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeItem, setActiveItem] = useState("Home");
  const navigate = useNavigate();

  const menuItems = [
    { icon: "ri-home-2-line", label: "Home"},
    { icon: "ri-group-line", label: "Advertisers", path: "/advertisers"},
    { icon: "ri-calendar-line", label: "Calendar" },
    { icon: "ri-mail-line", label: "Messages" },
    { icon: "ri-user-line", label: "Profile" },
    { icon: "ri-logout-box-line", label: "Logout" }
  ];

  const handleItemClick = (item) => {
    if (item.label !== "Logout") {
      setActiveItem(item.label);
      navigate(item.path)
    }
    // Add your navigation logic here
  };

  return (
    <div
      className={`sidebar ${isExpanded ? "expanded" : ""}`}
      onMouseEnter={() => setIsExpanded(true)}
      onMouseLeave={() => setIsExpanded(false)}
    >
      <div className="sidebar-content">
        <div className="logo-section">
          <i className="ri-dashboard-line"></i>
          <span className={`ms-3 ${isExpanded ? "visible" : ""}`}>Dashboard Pro</span>
        </div>

        <ul className="menu list-unstyled">
          {menuItems.map((item, index) => (
            <li
              key={index}
              className={activeItem === item.label ? "active" : ""}
              onClick={() => handleItemClick(item)}
            >
              <i className={item.icon}></i>
              <span className={`ms-1 ${isExpanded ? "visible" : ""}`}>{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>

  );
}