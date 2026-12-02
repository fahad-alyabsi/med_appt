
function Popup({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  return (
    <div
      className="popup-overlay"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="popup-content"
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="popup-close"
          onClick={onClose}
          aria-label="Close popup"
        >
          ×
        </button>

        {children}
      </div>
    </div>
  );
}

export default Popup;
