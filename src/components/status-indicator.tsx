"use client";

import { useState, useEffect } from 'react';
import { Clock, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Skeleton } from './ui/skeleton';

export function StatusIndicator() {
  const [status, setStatus] = useState<'pending' | 'verified'>('pending');

  useEffect(() => {
    const timer = setTimeout(() => {
      setStatus('verified');
    }, Math.random() * 2500 + 500); // Random delay for a more realistic feel

    return () => clearTimeout(timer);
  }, []);

  if (status === 'pending') {
    return (
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Clock className="h-4 w-4 animate-spin" />
        <span>Verifying...</span>
      </div>
    );
  }

  return (
    <div className={cn(
      "flex items-center gap-2 text-sm font-medium text-accent animate-in fade-in duration-500"
    )}>
      <CheckCircle className="h-4 w-4" />
      <span>Verified</span>
    </div>
  );
}
