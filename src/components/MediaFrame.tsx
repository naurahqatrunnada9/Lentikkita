import { useState } from "react";

interface MediaFrameProps {
  src?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: "eager" | "lazy";
  fallbackTitle?: string;
  fallbackSubtitle?: string;
}

export function MediaFrame({
  src,
  alt,
  className = "",
  imgClassName = "",
  loading = "lazy",
  fallbackTitle = "LentikKita",
  fallbackSubtitle = "Purbalingga, Jawa Tengah",
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#F3E5E8] text-[#382333] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          width="36"
          height="24"
          viewBox="0 0 36 24"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#A96F83]"
        >
          <path
            d="M4 17C10 9 26 9 32 17"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path d="M9 13L6 7" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
          <path d="M18 10V4" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
          <path d="M27 13L30 7" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
        </svg>
        <p className="font-display text-lg font-medium">{fallbackTitle}</p>
        <p className="text-xs text-[#665D63] mt-1">{fallbackSubtitle}</p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#F4EFE8] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
