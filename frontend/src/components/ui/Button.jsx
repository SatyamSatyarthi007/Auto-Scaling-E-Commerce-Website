

import React from 'react';

export default function Button({
  children,
  loading = false,
  disabled = false,
  className = '',
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  as: Component = 'button',
  ...props
}) {
  let baseClasses = 'btn';
  if (variant) baseClasses += ` btn-${variant}`;
  if (size) baseClasses += ` btn-${size}`;
  if (fullWidth) baseClasses += ' btn-full';
  
  return (
    <Component
      className={`${baseClasses} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <>
          <span className="btn-spinner"></span>
          Loading...
        </>
      ) : (
        children
      )}
    </Component>
  );
}

