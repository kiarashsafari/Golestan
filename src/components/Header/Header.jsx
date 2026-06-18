import logo from "../../dist/images/logo-golestan-web-1.webp";
import { navLinks } from "../../data/content";
import "./Header.css";

const Header = () => {
  return (
    <header className="header">
      <div className="container header__inner">
        <a href="#" className="header__logo" aria-label="Golestan Home">
          <img src={logo} alt="Golestan Logo" />
        </a>

        <nav className="header__nav" aria-label="main navigation">
          {navLinks.map((item) => (
            <a key={item} href="#" className="header__link">
              {item}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;
