import './Navbar.css'

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <a href="#home" className="nav-link">Home</a>
        <a href="#learning" className="nav-link">Learning</a>
        <a href="#schools" className="nav-link">Schools</a>
        <a href="#why-us" className="nav-link">Why Us</a>
        <a href="#about" className="nav-link">About Us</a>
        <a href="#contact" className="nav-link">Contact Us</a>
      </div>
    </nav>
  )
}

export default Navbar
