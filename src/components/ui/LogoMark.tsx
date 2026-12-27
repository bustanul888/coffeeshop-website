export function LogoMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="32" height="32" rx="8" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M11 14H22.5V20.5C22.5 23.8137 19.8137 26.5 16.5 26.5H17C13.6863 26.5 11 23.8137 11 20.5V14Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M22.5 16H24.5C25.8807 16 27 17.1193 27 18.5C27 19.8807 25.8807 21 24.5 21H22.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M14.5 10.5V11.8M18.5 9.5V11.8"
        stroke="#966744"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}
