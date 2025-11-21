'use client';

import * as React from 'react';

const Avatar = React.forwardRef(({ className = '', ...props }, ref) => (
  <div ref={ref} className={`inline-flex items-center justify-center rounded-full bg-secondary text-secondary-foreground font-semibold overflow-hidden ${className}`} {...props} />
));
Avatar.displayName = 'Avatar';

const AvatarImage = React.forwardRef(({ src, alt = '', ...props }, ref) => (
  <img ref={ref} src={src} alt={alt} className="w-full h-full rounded-full object-cover" {...props} />
));
AvatarImage.displayName = 'AvatarImage';

const AvatarFallback = React.forwardRef(({ children, ...props }, ref) => (
  <div ref={ref} {...props}>
    {children}
  </div>
));
AvatarFallback.displayName = 'AvatarFallback';

export { Avatar, AvatarImage, AvatarFallback };
