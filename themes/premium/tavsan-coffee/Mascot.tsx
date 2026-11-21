import { useId } from "react";

type TavsanMascotProps = {
  className?: string;
  /** Kulak sallama ve göz kırpma animasyonları. */
  animated?: boolean;
  title?: string;
};

/**
 * Tavşan Coffe maskotu: havuç yapraklı, turuncu kulaklı küçük tavşan.
 * Aynı çizim `public/tavsan-mascot.svg` olarak da var (chat avatarı için).
 */
export function TavsanMascot({ className, animated = false, title }: TavsanMascotProps) {
  const clipId = useId();

  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      data-animated={animated ? "true" : "false"}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <defs>
        <clipPath id={clipId}>
          <circle cx="32" cy="32" r="32" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <circle cx="32" cy="32" r="32" fill="#FFF3E8" />
        <ellipse cx="32" cy="66" rx="30" ry="14" fill="#FFE2CB" />

        <g className="tc-mascot__ear tc-mascot__ear--left">
          <path
            d="M22.5 31c-4.2-6.4-6.3-15.2-3.6-20 2.4-4.3 7.9-2.6 9.9 3.4 1.6 4.9 1.7 11 0.9 16.2"
            fill="#FFFFFF"
            stroke="#2D1D12"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M22.7 26.5c-2.3-4.4-3.3-9.6-2-12.3 1.3-2.6 4.1-1.4 5.1 2.3 0.9 3.2 0.9 7.2 0.4 10.3" fill="#FFB27A" />
        </g>
        <g className="tc-mascot__ear tc-mascot__ear--right">
          <path
            d="M41.5 31c4.2-6.4 6.3-15.2 3.6-20-2.4-4.3-7.9-2.6-9.9 3.4-1.6 4.9-1.7 11-0.9 16.2"
            fill="#FFFFFF"
            stroke="#2D1D12"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M41.3 26.5c2.3-4.4 3.3-9.6 2-12.3-1.3-2.6-4.1-1.4-5.1 2.3-0.9 3.2-0.9 7.2-0.4 10.3" fill="#FFB27A" />
        </g>

        <g className="tc-mascot__leaf">
          <path d="M32 26c-1.2-3.6-0.6-6.6 1.6-8.6 0.9 3 0.4 6-1.6 8.6Z" fill="#3BA55C" stroke="#1F5E33" strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M31.4 26.4c-2.8-2.1-4.6-4.6-4.6-7.4 2.9 0.9 4.6 3.6 4.6 7.4Z" fill="#4CC06E" stroke="#1F5E33" strokeWidth="1.2" strokeLinejoin="round" />
        </g>

        <path
          d="M32 26.5c10.6 0 18.4 7.1 18.4 16 0 8.7-7.8 14.5-18.4 14.5s-18.4-5.8-18.4-14.5c0-8.9 7.8-16 18.4-16Z"
          fill="#FFFFFF"
          stroke="#2D1D12"
          strokeWidth="2.2"
        />

        <ellipse cx="22.6" cy="46" rx="3.4" ry="2.1" fill="#FFB27A" opacity="0.55" />
        <ellipse cx="41.4" cy="46" rx="3.4" ry="2.1" fill="#FFB27A" opacity="0.55" />

        <g className="tc-mascot__eyes">
          <ellipse cx="25.8" cy="40.6" rx="2.3" ry="2.6" fill="#2D1D12" />
          <ellipse cx="38.2" cy="40.6" rx="2.3" ry="2.6" fill="#2D1D12" />
          <circle cx="26.6" cy="39.6" r="0.8" fill="#FFFFFF" />
          <circle cx="39" cy="39.6" r="0.8" fill="#FFFFFF" />
        </g>

        <path d="M30.2 44.6h3.6c0.5 0 0.8 0.6 0.4 1l-1.8 1.6c-0.2 0.2-0.6 0.2-0.8 0l-1.8-1.6c-0.4-0.4-0.1-1 0.4-1Z" fill="#F2711C" />
        <path
          d="M32 47.4v1.4m0 0c-0.6 1.3-2.4 1.6-3.4 0.6m3.4-0.6c0.6 1.3 2.4 1.6 3.4 0.6"
          fill="none"
          stroke="#2D1D12"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
