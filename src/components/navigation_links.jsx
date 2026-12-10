import { NavLink, useLocation } from 'react-router-dom';
import aldrienImage from '../aldrien.jpg';

const navLinkClass = ({ isActive }) => (isActive ? 'activeNav nav-link' : 'nav-link');

function NavigationLinks() {
  const { pathname } = useLocation();
  const isAboutActive = pathname === '/' || pathname === '/about';

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary fixed-top" id="sideNav">
      <NavLink className="navbar-brand" to="/">
        <span className="d-block d-lg-none">Aldrien Hate</span>
        <span className="d-none d-lg-block">
          <img
            className="img-fluid img-profile rounded-circle mx-auto mb-2"
            src={aldrienImage}
            alt="Aldrien Hate"
          />
        </span>
      </NavLink>
      <button
        className="navbar-toggler"
        type="button"
        data-toggle="collapse"
        data-target="#navbarSupportedContent"
        aria-controls="navbarSupportedContent"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon"></span>
      </button>
      <div className="collapse navbar-collapse" id="navbarSupportedContent">
        <ul className="navbar-nav">
          <li className="nav-item">
            <NavLink end className={isAboutActive ? 'activeNav nav-link' : 'nav-link'} to="/about">
              About
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink end className={navLinkClass} to="/work_experience">
              Work Experience
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink end className={navLinkClass} to="/education">
              Education
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink end className={navLinkClass} to="/skills">
              Skills
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink end className={navLinkClass} to="/references">
              References
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink end className={navLinkClass} to="/interest">
              Interests
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink end className={navLinkClass} to="/contact">
              Contact Me
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default NavigationLinks;
