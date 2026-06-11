import { NavLink } from "react-router-dom";
// Import the logo asset directly from the assets folder
import logo from "../assets/2Gather-dark.png";

interface NavbarProps {
  muted: boolean;
  onToggleMute: () => void;
}

export default function Navbar({ muted, onToggleMute }: NavbarProps) {
  return (
    <header className="navbar">
      <div className="navbar__inner">
        <NavLink to="/" className="navbar__brand">
          <img
            src={logo} // Use the imported logo reference here
            alt="2Gather Logo"
            width="120"
            height="40"
            className="navbar__logo"
          />
        </NavLink>

        <nav className="navbar__nav">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "navbar__link navbar__link--active" : "navbar__link"
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/spin"
            className={({ isActive }) =>
              isActive ? "navbar__link navbar__link--active" : "navbar__link"
            }
          >
            Spin Wheel
          </NavLink>

          <button
            type="button"
            className="icon-button"
            aria-label={muted ? "Unmute audio" : "Mute audio"}
            onClick={onToggleMute}
          >
            {muted ? "🔇" : "🔊"}
          </button>
        </nav>
      </div>
    </header>
  );
}
