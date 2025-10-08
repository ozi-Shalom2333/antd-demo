const Header = () => {
  return (
    <header className="header">
      <div className="logo">
        <span>Efflex Code</span>
      </div>
      <nav className="nav">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#contact">Contact</a>
      </nav>
      <div className="header-buttons">
        <button onClick={() => alert('Get Started')} className="btn btn-primary">
          Get Started
        </button>
        <button onClick={() => alert('Login')} className="btn btn-secondary">
          Login
        </button>
      </div>
    </header>
  );
};

export default Header;