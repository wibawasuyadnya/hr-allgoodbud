// src/components/Avatar.tsx
import React from 'react';

interface AvatarProps {
  src?: string | null;
  name: string;
  size?: 'sm' | 'md' | 'lg';
}

const Avatar = ({ src, name, size = 'md' }: AvatarProps) => {
  const getInitials = (fullName: string): string => {
    if (!fullName) return '';
    const parts = fullName.split(' ');
    if (parts.length > 1) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return fullName[0].toUpperCase();
  };

  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'w-8 h-8 text-sm';
      case 'lg':
        return 'w-20 h-20 text-3xl';
      case 'md':
      default:
        return 'w-12 h-12 text-xl';
    }
  };

  const initials = getInitials(name);
  const sizeClasses = getSizeClasses();

  return (
    <div className={`rounded-full flex items-center justify-center font-bold text-white bg-gray-400 ${sizeClasses}`}>
      {src ? (
        <img src={src} alt={`${name}'s avatar`} className="w-full h-full rounded-full object-cover" />
      ) : (
        <span>{initials}</span>
      )}
    </div>
  );
};

export default Avatar;