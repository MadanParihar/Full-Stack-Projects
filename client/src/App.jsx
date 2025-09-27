import React from 'react';
import { BrowserRouter as Router, Link } from 'react-router-dom';
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import Navbar from './Navbar';

function App() {
  return (
    <Router>
      <nav className="navbar navbar-expand-lg navbar-dark bg-secondary">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">College App</Link>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav">
              
              {/* User Dropdown */}
              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle" href="#" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                  User
                </a>
                <ul className="dropdown-menu" aria-labelledby="navbarDropdown">
                  <li><Link className="dropdown-item" to="/insertuser">Insert User</Link></li>
                  <li><Link className="dropdown-item" to="/displayuser">Display User</Link></li>
                </ul>
              </li>
              
              {/* Blog State Dropdown */}
              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle" href="#" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                  Blog State
                </a>
                <ul className="dropdown-menu" aria-labelledby="navbarDropdown">
                  <li><Link className="dropdown-item" to="/insert">Insert Blog</Link></li>
                  <li><Link className="dropdown-item" to="/display">Display Blog</Link></li>
                </ul>
              </li>

              {/* Blog Redux Dropdown */}
              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle" href="#" id="navbarDropdown2" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                  Blog Redux
                </a>
                <ul className="dropdown-menu" aria-labelledby="navbarDropdown2">
                  <li><Link className="dropdown-item" to="/insertredux">Insert Blog</Link></li>
                  <li><Link className="dropdown-item" to="/displayredux">Display Blog</Link></li>
                </ul>
              </li>

              {/* Billing Dropdown */}
              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle" href="#" id="navbarDropdown3" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                  Billing
                </a>
                <ul className="dropdown-menu" aria-labelledby="navbarDropdown3">
                  <li><Link className="dropdown-item" to="/billingstate">Billing State</Link></li>
                  <li><Link className="dropdown-item" to="/billingredux">Billing Redux</Link></li>
                </ul>
              </li>
              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle" href="#" id="navbarDropdown3" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                  Shopping
                </a>
                <ul className="dropdown-menu" aria-labelledby="navbarDropdown3">
                  <li><Link className="dropdown-item" to="/shoppingstate">Shopping State</Link></li>
                  <li><Link className="dropdown-item" to="/shoppingredux">Shopping Redux</Link></li>
                </ul>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <Navbar />
    </Router>
  );
}

export default App;
