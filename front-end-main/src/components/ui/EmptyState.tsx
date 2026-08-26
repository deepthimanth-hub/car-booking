import type { ReactNode } from 'react';
import { Inbox } from 'lucide-react';

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
}

export default function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-ink-100 text-ink-400">
        {icon || <Inbox className="h-10 w-10" />}
      </div>
      <div>
        <h3 className="text-lg font-bold text-ink-800">{title}</h3>
        {description && (
          <p className="mt-1 max-w-sm text-sm text-ink-500">{description}</p>
        )}
      </div>
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}
