export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g transform="rotate(32 20 20)">
        <path
          d="M18.5 4.9C10.6 6.5 6.8 12.8 6.8 20C6.8 27.2 10.6 33.5 18.5 35.1C25.0 27.0 12.0 13.0 18.5 4.9Z"
          fill="currentColor"
        />
        <path
          d="M21.5 35.1C29.4 33.5 33.2 27.2 33.2 20C33.2 12.8 29.4 6.5 21.5 4.9C15.0 13.0 28.0 27.0 21.5 35.1Z"
          fill="#966744"
        />
      </g>
    </svg>
  );
}
