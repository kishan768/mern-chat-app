import { useNotification } from "../../context/NotificationContext";

const NotificationList = ({ modalRef }) => {
  const { notifications, setNotifications } = useNotification();
  const handleClear = () => {
    setNotifications([]);
    modalRef.current?.close();
  };
  return (
    <dialog ref={modalRef} className="modal">
      <div className="modal-box">
        {/* header  */}

        {/* Header */}
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-lg">Notifications</h3>

          {notifications.length > 0 && (
            <button onClick={handleClear} className="btn btn-xs btn-error">
              Clear
            </button>
          )}
        </div>
        {/* actual notification  */}
        <div className="mt-4 space-y-2">
          {notifications.length === 0 ? (
            <p className="text-sm opacity-60">No notifications</p>
          ) : (
            notifications.map((notification) => (
              <div key={notification.id} className="p-3 rounded-lg bg-base-200">
                {notification.message}
              </div>
            ))
          )}
        </div>
      </div>
      <form method="dialog" className="modal-backdrop">
        <button>close</button>
      </form>
    </dialog>
  );
};

export default NotificationList;
