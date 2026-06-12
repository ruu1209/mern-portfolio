import React, { useState } from "react";
import Home from "../../pages/Home/Home";
import { Outlet } from "react-router-dom";
import {
  AiOutlineDoubleLeft,
  AiOutlineDoubleRight,
} from "react-icons/ai";
import "./Layout.css";
import Menus from "../Menus/Menus";

const Layout = () => {
  const [toggle, setToggle] = useState(true);

  const handleToggle = () => {
    setToggle(!toggle);
  };

  return (
    <div className="layout">
      <div className={toggle ? "sidebar sidebar-open" : "sidebar sidebar-close"}>
        <div className="sidebar-toggle">
          <p onClick={handleToggle}>
            {toggle ? (
              <AiOutlineDoubleLeft size={30} />
            ) : (
              <AiOutlineDoubleRight size={30} />
            )}
          </p>
        </div>

        <Menus toggle={toggle} />
      </div>

      <div className="content">
        <Outlet />
      </div>
    </div>
  );
};

export default Layout;