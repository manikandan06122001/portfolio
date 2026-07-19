import React from 'react';
import * as icons from 'lucide-react';

interface LucideIconProps {
  name: string;
  className?: string;
  size?: number;
}

export default function LucideIcon({ name, className = '', size = 20 }: LucideIconProps) {
  // Fallback to standard icon if not found
  const IconComponent = (icons as any)[name] || icons.HelpCircle;
  return <IconComponent className={className} size={size} />;
}
