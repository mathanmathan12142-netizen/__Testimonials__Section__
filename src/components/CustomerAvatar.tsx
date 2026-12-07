import {useState} from 'react';

interface CustomerAvatarProps {
  name: string;
  avatarUrl?: string;
  size?: 'sm' | 'md' | 'lg';
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return `${parts[0][0] ?? ''}${parts[parts.length - 1][0] ?? ''}`.toUpperCase();
}

const SIZE_CLASSES: Record<NonNullable<CustomerAvatarProps['size']>, string> = {
  sm: 'h-10 w-10 text-xs rounded-lg',
  md: 'h-12 w-12 text-sm rounded-xl',
  lg: 'h-16 w-16 text-base rounded-xl',
};

export function CustomerAvatar({name, avatarUrl, size = 'md'}: CustomerAvatarProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const sizeClass = SIZE_CLASSES[size];

  if (!avatarUrl || imageFailed) {
    return (
      <div
        aria-hidden="true"
        className={`${sizeClass} shrink-0 flex items-center justify-center bg-slate-100 border border-slate-200 font-display font-semibold text-slate-700 tracking-tight select-none`}
      >
        {getInitials(name)}
      </div>
    );
  }

  return (
    <div
      className={`${sizeClass} shrink-0 overflow-hidden border border-slate-200 bg-slate-100`}
    >
      <img
        src={avatarUrl}
        alt={`Portrait of ${name}`}
        referrerPolicy="no-referrer"
        onError={() => setImageFailed(true)}
        className="h-full w-full object-cover object-top"
      />
    </div>
  );
}
