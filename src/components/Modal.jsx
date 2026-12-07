function Modal({ title, message, onConfirm, onCancel, confirmText = "Confirm", danger = false }) {
    return (
        <div className="modal-overlay" onClick={onCancel}>
            <div
                className="confirmation-modal"
                onClick={(event) => event.stopPropagation()}
            >
                <h2>{title}</h2>
                <p>{message}</p>

                <div className="modal-actions">
                    <button
                        className="modal-cancel"
                        onClick={onCancel}
                    >
                        Cancel
                    </button>

                    <button
                        className={danger ? "modal-confirm danger" : "modal-confirm"}
                        onClick={onConfirm}
                    >
                        {confirmText}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Modal;
