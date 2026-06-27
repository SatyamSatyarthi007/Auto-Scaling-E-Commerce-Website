
import React from 'react';
import { useToast } from '../../context/ToastContext';

const typeClasses = {
  success: 'toast-success',
  error: 'toast-error',
  warning: 'toast-warning',
  info: 'toast-info'
};

export default function Toast({ toast }) {
  const { removeToast } = useToast();

  return (
    <div className={`toast ${typeClasses[toast.type] || 'toast-info'} animate-slide-right`}>
      <span>{toast.message}</span>
      <button className="toast-close" onClick={() => removeToast(toast.id)}>✕</button>
    </div>
  );
}
