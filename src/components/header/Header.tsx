import SystemSearch from '../systemSearch/SystemSearch.tsx';
import Icon from '../../utils/icons';

import './Header.css';
import UserInfo from '../userInfo/UserInfo';
import {type userInfo} from '../userInfo/UserInfo';


function Header({user}: {user: userInfo}) {
  function handleSystemSearch(searchValue: string) {
    console.log("Search value changed:", searchValue);
  }

  return (
    <>
      <header className="header-container">
        <div className="header-brand">
          <span className="header-logo">ABCD</span>
          <span className="header-divider" />
          <span className="header-title">Investigative and Audit Response System</span>
        </div>

        <SystemSearch onSearchChange={handleSystemSearch} />
        <div className="header-right">
          <UserInfo user={user} />
        </div>
      </header>
    </>
  );
}

export default Header;