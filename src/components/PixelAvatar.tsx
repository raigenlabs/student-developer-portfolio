import { avatarImg } from '../assets/images';

interface PixelAvatarProps {
  size?: number;
  className?: string;
  bordered?: boolean;
  onLoad?: () => void;
  onError?: () => void;
}

export function PixelAvatar({
  size = 64,
  className = '',
  bordered = true,
  onLoad,
  onError,
}: PixelAvatarProps) {
  return (
    <div
      style={size ? { width: size, height: size } : undefined}
      className={`relative overflow-hidden rounded-2xl bg-[#111317] flex items-center justify-center select-none shadow-xs ${
        bordered ? 'ring-1 ring-neutral-200 dark:ring-neutral-800' : ''
      } ${className}`}
    >
      <img
        src={avatarImg}
        alt="Profile Avatar"
        className="w-full h-full object-cover object-center"
        loading="eager"
        decoding="async"
        onLoad={onLoad}
        onError={onError}
      />
    </div>
  );
}

