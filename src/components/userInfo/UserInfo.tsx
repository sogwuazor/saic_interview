import React, { useRef, type JSX, type ReactNode, type Ref, useState } from 'react';
import { BaseModal } from '../modal/baseModal.tsx';
import Icon from '../../utils/icons';

import './UserInfo.css';

export interface userInfo {
  firstName: string;
  lastName: string;
  role: string[];
  email?: string;
}

interface nofications {
  count: number;
  messages: string[];
}

const roleMap: Record<string, string> = {
  'admin': 'Administrator',
  'user': 'User',
  'guest': 'Guest',
  'liaison': 'Liaison',
  'supervisor': 'Supervisor',
  'pa_staff': 'PA Staff',
};

function getAvatarInitials(user: userInfo) {
  const firstInitial = user.firstName.charAt(0).toUpperCase();
  const lastInitial = user.lastName.charAt(0).toUpperCase();
  return `${firstInitial}${lastInitial}`;
}

function getRole(user: userInfo) {
  if (user.role.length === 0) {
    return 'No role assigned';
  }
  const roleNames = user.role.map(role => roleMap[role] || role);
  return roleNames.join(' / ');
}


export default function UserInfo({ user, notifications = { count: 3, messages: [] } }) {
  const notificationCount = notifications?.count || 0;
  const [accountInfo, setAccountInfo]:[userInfo, (d) => void] = useState(user);
  const modal: Ref<HTMLDialogElement | null> = useRef(null);

  class UserInfoModal extends BaseModal {
    constructor(props) {
      super(props);
    }

    handleRoleChange(e) {
      this.props.options.data.role = [e.target.value];
    }

    handleInputChange(field, e) {
      this.props.options.data[field] = e.target.value;
    }

    getModalBody(): ReactNode | JSX.Element {
      return (<>
        <label> First Name: <input onChange={this.handleInputChange.bind(this, 'firstName')} defaultValue={accountInfo.firstName} placeholder={'Enter first name'} /> </label>
        <label> Last Name: <input onChange={this.handleInputChange.bind(this, 'lastName')} defaultValue={accountInfo.lastName} placeholder={'Enter last name'} /> </label>
        <label> Role:
          <select
            defaultValue={roleMap[accountInfo.role] ? accountInfo.role : 'user'}
            onChange={this.handleRoleChange.bind(this)}>
            {Object.entries(roleMap).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
      </>);
    }
  }

  function handleModalOpen() {
    modal.current?.showModal();
  }

  function handleModalClose(data = null) {
    if (data != null) {
      setAccountInfo(prev => ({
        ...prev,
        ...data
      }));
    }
  }

  return (
    <>
      <button className="header-bell" aria-label="Notifications">
        <Icon name="bellSolid" size={22} />
        <span className="header-bell-badge">{notificationCount}</span>
      </button>
      <div className="header-user">
        <div className="avatar">{getAvatarInitials(user)}</div>
        <div className="header-user-text user-text">
          <strong>{accountInfo.firstName} {accountInfo.lastName}</strong>
          <span>{getRole(accountInfo)}</span>
        </div>
        <div className={'chevronDown'} onClick={handleModalOpen}><Icon name="chevronDown" size={16} /></div>
      </div>

      <UserInfoModal
        ref={modal}
        title="Change logged in user"
        options={{ data: accountInfo }}
        onClose={handleModalClose}
        onSubmit={handleModalClose} />
    </>
  );
}