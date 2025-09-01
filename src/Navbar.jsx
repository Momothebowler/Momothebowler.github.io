
import { Link } from 'react-router-dom';
import { memo } from 'react';
import "./navbar.css"
function Navbar() {
  return (
    <>
    
    <nav>
      <h2>hi2</h2>
      <div className = "nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/board">Board</Link>
      </div>
    </nav>
    <h1>hi</h1></>
  );
}

export default memo(Navbar);