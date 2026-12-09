import {FaRegBell} from 'react-icons/fa';

function Notifications({notifications}) {
  const count = notifications.length;

  return (
    <div className="notifications">
      <FaRegBell className="notification-icon" />
    </div>
  );
}

export default Notifications;