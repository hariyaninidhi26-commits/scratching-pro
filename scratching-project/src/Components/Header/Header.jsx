import "./Header.css";

function Header() {
  return (
    <header className="header">

      <div className="logo">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Scratchlogo.svg/512px-Scratchlogo.svg.png"
          alt="Scratch Logo"
        />
      </div>

      <nav className="navbar">
        <ul>
          <li><a href="#hero">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#features">Features</a></li>
          <li><a href="#topics">Topics</a></li>
          <li><a href="#community">Community</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      <div className="header-buttons">
        <button className="login-btn">Login</button>
        <button className="join-btn">Join</button>
      </div>

    </header>
  );
}

export default Header;