
import { useEffect, useState } from 'react';
import { CheckCircle, AlertCircle, X } from 'lucide-react';

export const showNotification = (message, type = 'success') => {
  window.dispatchEvent(
    new CustomEvent('app-notification', {
      detail: { message, type }
    })
  );
};

function Notification() {
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    const handleNotification = (event) => {
      setNotification(event.detail);
    };

    window.addEventListener('app-notification', handleNotification);

    return () => {
      window.removeEventListener('app-notification', handleNotification);
    };
  }, []);

  if (!notification) return null;

  const isSuccess = notification.type === 'success';

  return (
    <div className={`notification ${isSuccess ? 'success' : 'error'}`}>
      {isSuccess ? <CheckCircle size={21} /> : <AlertCircle size={21} />}

      <span>{notification.message}</span>

      <button
        onClick={() => setNotification(null)}
        aria-label="Close notification"
      >
        <X size={18} />
      </button>
    </div>
  );
}

export default Notification;
