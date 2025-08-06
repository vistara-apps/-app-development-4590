import React, { useState, useEffect } from 'react';
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react';

const Toast = ({ 
  id,
  type = 'info', 
  title, 
  message, 
  duration = 5000, 
  onClose,
  action
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        handleClose();
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [duration]);

  const handleClose = () => {
    setIsExiting(true);
    setTimeout(() => {
      setIsVisible(false);
      onClose?.(id);
    }, 200);
  };

  const getToastStyles = () => {
    const baseStyles = {
      transform: isExiting ? 'translateX(100%)' : 'translateX(0)',
      opacity: isExiting ? 0 : 1,
      transition: 'all 200ms ease-in-out'
    };

    const typeStyles = {
      success: {
        background: 'var(--color-success-50)',
        borderColor: 'var(--color-success-200)',
        color: 'var(--color-success-800)'
      },
      error: {
        background: 'var(--color-error-50)',
        borderColor: 'var(--color-error-200)',
        color: 'var(--color-error-800)'
      },
      warning: {
        background: 'var(--color-warning-50)',
        borderColor: 'var(--color-warning-200)',
        color: 'var(--color-warning-800)'
      },
      info: {
        background: 'var(--color-primary-50)',
        borderColor: 'var(--color-primary-200)',
        color: 'var(--color-primary-800)'
      }
    };

    return { ...baseStyles, ...typeStyles[type] };
  };

  const getIcon = () => {
    const iconProps = { size: 20 };
    
    switch (type) {
      case 'success':
        return <CheckCircle {...iconProps} style={{ color: 'var(--color-success-600)' }} />;
      case 'error':
        return <AlertCircle {...iconProps} style={{ color: 'var(--color-error-600)' }} />;
      case 'warning':
        return <AlertTriangle {...iconProps} style={{ color: 'var(--color-warning-600)' }} />;
      case 'info':
      default:
        return <Info {...iconProps} style={{ color: 'var(--color-primary-600)' }} />;
    }
  };

  if (!isVisible) return null;

  return (
    <div
      role="alert"
      aria-live="polite"
      style={{
        ...getToastStyles(),
        display: 'flex',
        alignItems: 'flex-start',
        gap: 'var(--space-3)',
        padding: 'var(--space-4)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid',
        boxShadow: 'var(--shadow-lg)',
        maxWidth: '400px',
        minWidth: '300px'
      }}
    >
      <div style={{ flexShrink: 0, marginTop: '2px' }}>
        {getIcon()}
      </div>
      
      <div style={{ flex: 1, minWidth: 0 }}>
        {title && (
          <div style={{
            fontWeight: 'var(--font-weight-semibold)',
            fontSize: 'var(--font-size-sm)',
            marginBottom: title && message ? 'var(--space-1)' : 0
          }}>
            {title}
          </div>
        )}
        
        {message && (
          <div style={{
            fontSize: 'var(--font-size-sm)',
            lineHeight: 'var(--line-height-relaxed)',
            opacity: 0.9
          }}>
            {message}
          </div>
        )}
        
        {action && (
          <div style={{ marginTop: 'var(--space-3)' }}>
            {action}
          </div>
        )}
      </div>
      
      <button
        onClick={handleClose}
        style={{
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: 'var(--space-1)',
          borderRadius: 'var(--radius-base)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: 0.7,
          transition: 'opacity var(--transition-base)'
        }}
        onMouseEnter={(e) => e.target.style.opacity = 1}
        onMouseLeave={(e) => e.target.style.opacity = 0.7}
        aria-label="Close notification"
      >
        <X size={16} />
      </button>
    </div>
  );
};

// Toast Container Component
export const ToastContainer = ({ toasts = [], onRemoveToast }) => {
  return (
    <div
      style={{
        position: 'fixed',
        top: 'var(--space-4)',
        right: 'var(--space-4)',
        zIndex: 'var(--z-tooltip)',
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--space-3)',
        pointerEvents: 'none'
      }}
    >
      {toasts.map((toast) => (
        <div key={toast.id} style={{ pointerEvents: 'auto' }}>
          <Toast
            {...toast}
            onClose={onRemoveToast}
          />
        </div>
      ))}
    </div>
  );
};

export default Toast;

