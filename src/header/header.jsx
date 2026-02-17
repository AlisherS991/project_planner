import './header.css';

const Header = ({ user }) => { // Receiving 'user' prop
  return (
    <div className="header-container">
      <div className="search">
        <span className="material-icons">search</span>
        <input type="search" placeholder="Search..." className="search-input" />
      </div>

      <div className="user-profile-header">
        <button className="icon-button">
          <span className="material-icons">notifications</span>
        </button>
        <div className="text-info">
          <div className="user-name">{user.surname} {user.name}</div>
          <div className="user-role">{user.role_name}</div>
        </div>
      </div>
    </div>
  );
}

export default Header;