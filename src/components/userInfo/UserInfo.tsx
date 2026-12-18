import React, { useRef, type JSX, type ReactNode, type Ref, useState } from 'react';
import { BaseModal } from '../modal/baseModal.tsx';
import Icon from '../../utils/icons';

import './UserInfo.css';
import './UserInfoModal.css';

export interface userInfo {
  firstName: string;
  lastName: string;
  role: string[];
  email?: string;
}

interface notifications {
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
  const [notification, setNotification] = useState('');

  class UserInfoModal extends BaseModal {
    roles: string[]
    firstName: string
    lastName: string

    constructor(props) {
      super(props);
      this.roles = props.options.data.role;
      this.lastName = props.options.data.lastName;
      this.firstName = props.options.data.firstName;
    }

    handleRoleChange(e) {
      const selected = e.target.checked;
      const value = e.target.value;
      const foundAt = this.roles.indexOf(value);
      if (selected) {
        if (foundAt === -1){
          this.roles.push(value);
        }
      } else {
        if (foundAt !== -1) {
          this.roles.splice(foundAt, 1);
        }
      }
    }

    handleInputChange(field, e) {
      this[field] = e.target.value;
    }

    handleSubmit(e) {
      e.preventDefault();
      this.props.onSubmit({firstName: this.firstName, lastName:this.lastName, role: this.roles});
      this.close();
    }

    getModalBody(): ReactNode | JSX.Element {
      return (<>
        <label> First Name: <input onChange={this.handleInputChange.bind(this, 'firstName')} defaultValue={this.firstName} placeholder={'Enter first name'} /> </label>
        <label> Last Name: <input onChange={this.handleInputChange.bind(this, 'lastName')} defaultValue={this.lastName} placeholder={'Enter last name'} /> </label>
        <div>
          <span> Role:</span>
          <div className={'roles'}>
            {
              Object.entries(roleMap).map(([value, label]) =>
                (<label key={value}> <input onChange={this.handleRoleChange.bind(this)} type={'checkbox'} defaultValue={value} defaultChecked={this.roles?.indexOf(value) !== -1} /> {label}
                </label>)
              )
            }
          </div>
        </div>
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
        class={"user-info-modal"}
        title="Change logged in user"
        options={{ data: accountInfo }}
        onClose={handleModalClose}
        onSubmit={handleModalClose} />
    </>
  );
}