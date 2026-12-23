type Props = {
  happy?: boolean;
  className?: string;
};

export default function PortfolioAgentMascot({ happy = false, className = "" }: Props) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`agent-mascot ${className}`.trim()}
    >
      <path d="M32 15V9.5" stroke="#eef1f6" strokeWidth="2.5" strokeLinecap="round" />
      <circle className="agent-mascot-orb" cx="32" cy="7" r="3.5" fill="#f07b72" />

      <rect className="agent-mascot-arm-left" x="5" y="30" width="8" height="15" rx="4" fill="#f07b72" />
      <rect className="agent-mascot-arm-right" x="51" y="30" width="8" height="15" rx="4" fill="#f07b72" />

      <rect x="11" y="15" width="42" height="38" rx="14" fill="#eef1f6" stroke="#11131a" strokeWidth="2.5" />
      <path d="M18 22c3-3 7-4 11-4" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.8" />

      <circle cx="21" cy="37" r="3" fill="#e2655c" opacity="0.55" />
      <circle cx="43" cy="37" r="3" fill="#e2655c" opacity="0.55" />

      {happy ? (
        <g stroke="#11131a" strokeWidth="2.5" strokeLinecap="round">
          <path d="M22 32c2-2.5 5-2.5 7 0" />
          <path d="M35 32c2-2.5 5-2.5 7 0" />
        </g>
      ) : (
        <g className="agent-mascot-eyes" fill="#11131a">
          <ellipse cx="25.5" cy="31.5" rx="2.8" ry="3.6" />
          <ellipse cx="38.5" cy="31.5" rx="2.8" ry="3.6" />
          <circle cx="26.5" cy="30.2" r="0.9" fill="#eef1f6" />
          <circle cx="39.5" cy="30.2" r="0.9" fill="#eef1f6" />
        </g>
      )}

      <path d="M27 40c2.5 2.8 7.5 2.8 10 0" stroke="#11131a" strokeWidth="2.5" strokeLinecap="round" />

      <rect x="20" y="53" width="8" height="4" rx="2" fill="#f07b72" />
      <rect x="36" y="53" width="8" height="4" rx="2" fill="#f07b72" />
    </svg>
  );
}
