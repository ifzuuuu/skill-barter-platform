import { Inbox, User } from 'lucide-react';
import '../styles/Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <h1 className="navbar-logo">Skill Barter</h1>

        <div className="navbar-actions">
          <button className="navbar-icon-button" title="Inbox">
            <Inbox size={24} />
          </button>
          <button className="navbar-icon-button" title="Profile">
            <User size={24} />
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
