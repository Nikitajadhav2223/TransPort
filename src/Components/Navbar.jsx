// import React from "react";

// const navbar=()=>{
//     <div>

//     </div>

// }
// export default navbar;


import { useState, useEffect, useRef } from "react";

function Navbar() {
  const [offcanvasOpen, setOffcanvasOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Prevent body scroll when offcanvas is open
  useEffect(() => {
    document.body.style.overflow = offcanvasOpen ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [offcanvasOpen]);

  const handleSearch = (e) => {
    e.preventDefault();
    alert(`Searching for: ${searchQuery}`);
  };

  return (
    <>
      {/* ── Navbar ── */}
      <nav
        className="navbar bg-body-tertiary fixed-top"
        style={{ borderBottom: "1px solid rgba(0,0,0,0.08)" }}
      >
        <div className="container-fluid">
          <a className="navbar-brand" href="#">
            Offcanvas navbar
          </a>

          {/* Hamburger toggler */}
          <button
            className="navbar-toggler"
            type="button"
            aria-label="Toggle navigation"
            onClick={() => setOffcanvasOpen(true)}
          >
            <span className="navbar-toggler-icon"></span>
          </button>
        </div>
      </nav>

      {/* ── Backdrop ── */}
      {offcanvasOpen && (
        <div
          onClick={() => setOffcanvasOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.45)",
            zIndex: 1040,
            transition: "opacity 0.3s",
          }}
        />
      )}

      {/* ── Offcanvas panel ── */}
      <div
        tabIndex="-1"
        aria-labelledby="offcanvasNavbarLabel"
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          height: "100%",
          width: "300px",
          background: "var(--bs-body-bg, #e4a4a4)",
          zIndex: 1045,
          transform: offcanvasOpen ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.3s ease",
          display: "flex",
          flexDirection: "column",
          boxShadow: "-4px 0 20px rgba(0,0,0,0.12)",
        }}
      >
        {/* Offcanvas header */}
        <div
          className="offcanvas-header"
          style={{ borderBottom: "1px solid rgba(0,0,0,0.1)" }}
        >
          <h5 className="offcanvas-title" id="offcanvasNavbarLabel">
            Offcanvas
          </h5>
          <button
            type="button"
            className="btn-close"
            aria-label="Close"
            onClick={() => setOffcanvasOpen(false)}
          />
        </div>

        {/* Offcanvas body */}
        <div className="offcanvas-body">
          <ul className="navbar-nav justify-content-end flex-grow-1 pe-3">
            {/* Home */}
            <li className="nav-item">
              <a
                className="nav-link active"
                aria-current="page"
                href="#"
                onClick={() => setOffcanvasOpen(false)}
              >
                Home
              </a>
            </li>

            {/* Link */}
            <li className="nav-item">
              <a
                className="nav-link"
                href="#"
                onClick={() => setOffcanvasOpen(false)}
              >
                Link
              </a>
            </li>

            {/* Dropdown */}
            <li className="nav-item dropdown" ref={dropdownRef}>
              <a
                className="nav-link dropdown-toggle"
                href="#"
                role="button"
                aria-expanded={dropdownOpen}
                onClick={(e) => {
                  e.preventDefault();
                  setDropdownOpen((prev) => !prev);
                }}
              >
                Dropdown
              </a>

              <ul
                className={`dropdown-menu${dropdownOpen ? " show" : ""}`}
                style={{ position: "static", marginTop: "4px" }}
              >
                <li>
                  <a
                    className="dropdown-item"
                    href="#"
                    onClick={() => {
                      setDropdownOpen(false);
                      setOffcanvasOpen(false);
                    }}
                  >
                    Action
                  </a>
                </li>
                <li>
                  <a
                    className="dropdown-item"
                    href="#"
                    onClick={() => {
                      setDropdownOpen(false);
                      setOffcanvasOpen(false);
                    }}
                  >
                    Another action
                  </a>
                </li>
                <li>
                  <hr className="dropdown-divider" />
                </li>
                <li>
                  <a
                    className="dropdown-item"
                    href="#"
                    onClick={() => {
                      setDropdownOpen(false);
                      setOffcanvasOpen(false);
                    }}
                  >
                    Something else here
                  </a>
                </li>
              </ul>
            </li>
          </ul>

          {/* Search form */}
          <form className="d-flex mt-3" role="search" onSubmit={handleSearch}>
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search"
              aria-label="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button className="btn btn-outline-success" type="submit">
              Search
            </button>
          </form>
        </div>
      </div>

      {/* Page content padding so it's not hidden under fixed navbar */}
      <div style={{ paddingTop: "70px" }}>
        <div className="container mt-4">
          <h4>Page Content</h4>
          <p className="text-muted">
            Click the hamburger icon in the top-right to open the offcanvas navbar.
          </p>
        </div>
      </div>
    </>
  );
}

export default Navbar;
