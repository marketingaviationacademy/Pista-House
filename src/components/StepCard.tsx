import { useState } from 'react';
import { ArrowRight, Check, Plane } from 'lucide-react';

interface StepCardProps {
  stepNumber: string;
  title: string;
  description: string;
  buttonLabel: string;
  imagePath: string;
  imageAlt: string;
  href: string;
  isVisited?: boolean;
  visitedLabel?: string;
  isAttentionActive?: boolean;
  entranceClassName?: string;
  onStepClick: () => void;
}

export function StepCard({
  stepNumber,
  title,
  description,
  buttonLabel,
  imagePath,
  imageAlt,
  href,
  isVisited = false,
  visitedLabel = 'VISITED',
  isAttentionActive = false,
  entranceClassName = '',
  onStepClick,
}: StepCardProps) {
  const [imageError, setImageError] = useState(false);
  const [tapAnimating, setTapAnimating] = useState(false);

  const handleClick = () => {
    setTapAnimating(true);
    window.setTimeout(() => setTapAnimating(false), 240);
    onStepClick();
  };

  return (
    <article
      className={[
        'group flex flex-col h-full rounded-xl p-4 sm:p-5 lg:p-6 transition-all duration-500 ease-out border',
        isVisited
          ? 'bg-[#F2F8F4] border-[#C5DFD0]'
          : 'bg-white border-[#E4E8EC] hover:border-[#CFD6DC]',
        'shadow-[0_4px_24px_rgba(31,41,51,0.04)]',
        entranceClassName,
      ].join(' ')}
    >
      {/* Clean Aviation Photography Container */}
      <div className="relative w-full aspect-[16/9] sm:aspect-[16/10] lg:aspect-auto lg:h-[clamp(160px,27vh,268px)] overflow-hidden rounded-lg bg-[#EFF3F6] shrink-0">
        {!imageError ? (
          <img
            src={imagePath}
            alt={imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            loading="eager"
            decoding="async"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-[#F4F7F9] text-[#7D8A93]">
            <Plane className="w-10 h-10 mb-2 stroke-[1.35]" aria-hidden="true" />
            <span className="text-xs font-medium tracking-wider">{title}</span>
          </div>
        )}
      </div>

      {/* Text Content Block */}
      <div className="flex flex-col flex-1 pt-4 lg:pt-5">
        {/* Step Indicator Row */}
        <div className="flex items-center justify-between gap-3 min-h-[22px]">
          <span
            className={[
              'text-[12px] font-semibold tracking-[0.14em] tabular-nums transition-colors duration-400',
              isVisited ? 'text-[#1E6B45]' : 'text-[#E1261C]',
            ].join(' ')}
          >
            {stepNumber}
          </span>

          {isVisited && (
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.12em] text-[#1E6B45] animate-visited-label whitespace-nowrap shrink-0">
              <span
                className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#1E6B45] text-white animate-tick-in"
                aria-hidden="true"
              >
                <Check className="w-2.5 h-2.5 stroke-[3]" />
              </span>
              {visitedLabel}
            </span>
          )}
        </div>

        {/* Heading */}
        <h2
          className={[
            'mt-1.5 text-[17px] sm:text-[18px] lg:text-[20px] font-bold tracking-[0.02em] leading-snug transition-colors duration-400',
            isVisited ? 'text-[#185537]' : 'text-[#2F393F]',
          ].join(' ')}
        >
          {title}
        </h2>

        {/* Description */}
        <p className="mt-1.5 text-[13.5px] sm:text-[14px] leading-[1.58] text-[#5C6870] max-w-[44ch]">
          {description}
        </p>

        {/* Action Button anchored cleanly at bottom for equal card button alignment */}
        <div className="mt-auto pt-4 lg:pt-5">
          <div className="relative">
            {isAttentionActive && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-1 rounded-[10px] bg-[#E1261C]/22 blur-[6px] step-two-attention-glow"
              />
            )}
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleClick}
              className={[
                'relative z-10 w-full h-[46px] sm:h-[48px] px-5 rounded-lg inline-flex items-center justify-center gap-2',
                'text-[12.5px] sm:text-[13px] font-semibold tracking-[0.06em] text-white whitespace-nowrap',
                'transition-colors duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
                isVisited
                  ? 'bg-[#1E6B45] hover:bg-[#175436] focus-visible:ring-[#1E6B45]'
                  : 'bg-[#E1261C] hover:bg-[#C61E15] focus-visible:ring-[#E1261C]',
                isAttentionActive ? 'step-two-attention-btn' : '',
                tapAnimating ? 'animate-button-confirm' : '',
              ].join(' ')}
            >
              <span>{buttonLabel}</span>
              <ArrowRight
                className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
