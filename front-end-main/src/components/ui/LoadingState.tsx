import type { ReactNode } from 'react';
import { Loader2 } from 'lucide-react';

interface LoadingStateProps {
  message?: string;
  className?: string;
  children?: ReactNode;
}

export default function LoadingState({
  message = 'Loading...',
  className = '',
  children,
}: LoadingStateProps) {
  return (
    <div className={`flex flex-col items-center justify-center gap-3 py-16 ${className}`}>
      {children || <Loader2 className="h-8 w-8 animate-spin text-brand-500" />}
      <p className="text-sm font-medium text-ink-500">{message}</p>
    </div>
  );
}
