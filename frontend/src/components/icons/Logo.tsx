interface LogoProps {
  size?: number
  className?: string
}

export default function Logo({ size = 40, className = '' }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Blue Collar Apps Co."
      role="img"
    >
      {/* Knife blade */}
      <path d="M5 4L24 23H19.5L4 8.5L5 4Z" fill="#EC5B13" />
      {/* Knife handle */}
      <rect x="22" y="21" width="11" height="5" rx="2" fill="#EC5B13" opacity="0.9" />
      {/* Gantry rail — primary */}
      <rect x="2" y="28" width="36" height="2.5" rx="1" fill="#EC5B13" />
      {/* Gantry rail — shadow */}
      <rect x="2" y="32" width="36" height="1.5" rx="0.75" fill="#EC5B13" opacity="0.4" />
    </svg>
  )
}
