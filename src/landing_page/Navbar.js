import React from "react";
import {Link} from "react-router-dom";
import { useState, useRef } from "react";
import ClickAwayListener from "@mui/material/ClickAwayListener";
import Grow from "@mui/material/Grow";
import Paper from "@mui/material/Paper";
import Popper from "@mui/material/Popper";
import MenuItem from "@mui/material/MenuItem";
import MenuList from "@mui/material/MenuList";


function Navbar() {
  const [open, setOpen] = useState(false);
const anchorRef = useRef(null);

const handleToggle = () => {
  setOpen((prevOpen) => !prevOpen);
};

const handleClose = (event) => {
  if (anchorRef.current && anchorRef.current.contains(event.target)) {
    return;
  }
  setOpen(false);
};

function handleListKeyDown(event) {
  if (event.key === "Tab") {
    event.preventDefault();
    setOpen(false);
  } else if (event.key === "Escape") {
    setOpen(false);
  }
}

  return (
    <div className="container-fluid sticky-top">
     <nav
      class="navbar navbar-expand-lg border-bottom p-3 px-5"
      style={{ backgroundColor: "#FFF" }}
    >
      <div class="container">
        <Link class="navbar-brand" to="/">
          <img
            src="media/images/logo.svg"
            style={{ width: "25%" }}
            alt="Logo"/>
            </Link>
 <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarSupportedContent">
          <form class="d-flex" role="search">
            <ul class="navbar-nav mb-lg-0">
              <li class="nav-item">
                <Link class="nav-link active" aria-current="page" to="/signup">
                  Signup
                </Link>
              </li>
              <li class="nav-item">
                <Link class="nav-link active" to="/about">
                  About
                </Link>
              </li>
              <li class="nav-item">
                <Link class="nav-link active" to="/product">
                  Product
                </Link>
              </li>
              <li class="nav-item">
                <Link class="nav-link active" to="/price">
                  Pricing
                </Link>
              </li>
              <li class="nav-item">
                <Link class="nav-link active" to="/support">
                  Support
                </Link>
              </li>
               {/* <li class="nav-item">
                <Link class="nav-link active" to="/">
                  <i class="fa-solid fa-bars"></i> */}
                {/* </Link> */}

<li class="nav-item">
  <span
    class="nav-link active"
    style={{ cursor: "pointer" }}
    ref={anchorRef}
    onClick={handleToggle}
  >
    <i class="fa-solid fa-bars"></i>
  </span>

  {/* ✅ Dropdown menu connected to hamburger */}
  <Popper
    open={open}
    anchorEl={anchorRef.current}
    role={undefined}
    placement="bottom-end"
    transition
    disablePortal
    style={{ zIndex: 1300 }}
  >
    {({ TransitionProps, placement }) => (
      <Grow
        {...TransitionProps}
        style={{
          transformOrigin:
            placement === "bottom-end" ? "right top" : "right bottom",
        }}
      >
        <Paper>
          <ClickAwayListener onClickAway={handleClose}>
            <MenuList
              autoFocusItem={open}
              id="composition-menu"
              aria-labelledby="composition-button"
              onKeyDown={handleListKeyDown}
            >
              <MenuItem onClick={handleClose}>Profile</MenuItem>
              <MenuItem onClick={handleClose}>My Account</MenuItem>
              <MenuItem onClick={handleClose}>Logout</MenuItem>
            </MenuList>
          </ClickAwayListener>
        </Paper>
      </Grow>
    )}
  </Popper>
              </li>
            </ul>
          </form>
        </div>
      </div>
    </nav>
    </div>
  );
}

export default Navbar;
