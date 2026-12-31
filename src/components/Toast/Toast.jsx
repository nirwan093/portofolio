import { IconCheck } from '../Icons/Icons';
import './Toast.css';

export default function Toast({ message, visible }) {
  return (
    <div
      className={`toast${visible ? ' show' : ''}`}
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      <IconCheck className="toast-icon" width={18} height={18} strokeWidth={2.4} />
      <span>{message}</span>
    </div>
  );
}
