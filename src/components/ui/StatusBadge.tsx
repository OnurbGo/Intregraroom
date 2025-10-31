import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  status: 'available' | 'occupied' | 'maintenance';
  children: React.ReactNode;
  className?: string;
}

export function StatusBadge({ status, children, className }: StatusBadgeProps) {
  return (
    <span className={cn("status-badge", `status-badge.${status}`, className)}>
      {children}
    </span>
  );
}