import { Link } from 'react-router';
import './TopNav.css';

export const TopNav = () => {
  return (
    <header className="top-nav">
      <Link className="top-nav__title" to="/">Rasy psów</Link>
      <nav aria-label="Nawigacja główna">
        <ul className="top-nav__links">
          <li><Link to="/">Strona główna</Link></li>
          <li><Link to="/dogs">Rasy psów</Link></li>
        </ul>
      </nav>
    </header>
  );
};
