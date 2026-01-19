import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light">
      <div className="container">
        <Link className="navbar-brand text-uppercase" to="/">
          <strong>Contact</strong> App
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;