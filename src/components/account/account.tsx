import { LiaAngleDownSolid } from "react-icons/lia";

import './account.css';

interface AccountProps {
  user: AccountType;
}

interface AccountType {
  firstName: string;
  lastName: string;
  role: string;
}

function showDropDown() {
  console.log('show dropdown here');
}

function Account({user}:AccountProps) {
  return (
    <>
      <div className='account-container'>
        <div className='image-icon'></div>
        <div className='account-information'>
          <div className="upper">{user.firstName} {user.lastName} </div>
          <div className="lower">{user.role}</div>
        </div>
        <LiaAngleDownSolid onClick={showDropDown}/>
      </div>
    </>
  )
}

export default Account;