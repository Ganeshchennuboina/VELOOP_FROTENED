import { useEffect } from "react";
import { AlertCircle, CheckCircle2, X } from "lucide-react";
import "../styles/Toast.css";

function Toast({ message, type = "success", onClose }) {
  useEffect(() => {
    if (!message) {
      return undefined;
    }

    const timeout = window.setTimeout(onClose, 3500);
    return () => window.clearTimeout(timeout);
  }, [message, onClose]);

  if (!message) {
    return null;
  }

  const Icon = type === "error" ? AlertCircle : CheckCircle2;

  return (
    <div className={`toast toast--${type}`} role="status" aria-live="polite">
      <Icon size={20} aria-hidden="true" />
      <span>{message}</span>
      <button type="button" aria-label="Close notification" onClick={onClose}>
        <X size={17} />
      </button>
    </div>
  );
}

export default Toast;
