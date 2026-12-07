import {
    createContext,
    useContext,
    useState,
    useCallback,
    useEffect
} from "react";

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
    const [toast, setToast] = useState(null);

    const showToast = useCallback((message, type = "success") => {
        setToast({
            id: Date.now(),
            message,
            type
        });
    }, []);

    useEffect(() => {
        if (!toast) return;

        const timer = setTimeout(() => {
            setToast(null);
        }, 3000);

        return () => clearTimeout(timer);
    }, [toast]);

    return (
        <ToastContext.Provider value={{ showToast }}>
            {children}

            {toast && (
                <div className={`toast toast-${toast.type}`} role="status">
                    <span>{toast.message}</span>

                    <button onClick={() => setToast(null)}>
                        ×
                    </button>
                </div>
            )}
        </ToastContext.Provider>
    );
}

export function useToast() {
    return useContext(ToastContext);
}
