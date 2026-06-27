const variantMap = {
  primary: 'badge-primary',
  success: 'badge-success',
  warning: 'badge-warning',
  error: 'badge-error',
  danger: 'badge-error',
  info: 'badge-info',
  pending: 'badge-warning',
  processing: 'badge-info',
  shipped: 'badge-primary',
  delivered: 'badge-success',
  cancelled: 'badge-error',
};

export default function Badge({ children, variant = 'primary', className = '' }) {
  const varClass = variantMap[variant] || 'badge-primary';
  return (
    <span className={`badge ${varClass} ${className}`}>
      {children}
    </span>
  );
}

export function OrderStatusBadge({ status }) {
  const statusMap = {
    pending: 'warning',
    processing: 'info',
    shipped: 'primary',
    delivered: 'success',
    cancelled: 'error',
  };
  return <Badge variant={statusMap[status?.toLowerCase()] || 'primary'}>{status}</Badge>;
}
