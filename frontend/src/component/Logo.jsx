import { Link } from "react-router-dom";

const Logo = ({ className = "", showText = true }) => (
  <Link to="/" className={`flex items-center gap-2.5 ${className}`}>
    <svg
      width="36"
      height="36"
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="2" y="2" width="32" height="32" rx="10" className="fill-fresh-500" />
      <path
        d="M8 14 L10 25.5 Q18 28 26 25.5 L28 14"
        stroke="white"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6 14 L30 14"
        stroke="white"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M9 18.5 L27 18.5 M9.5 22.5 L26.5 22.5"
        stroke="white"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeOpacity="0.45"
      />
      <path
        d="M21.5 17.5 C25.5 11.5, 28.5 6.5, 27 4.5 C25 6.5, 20 12.5, 18.5 17.5 Z"
        fill="white"
      />
      <path
        d="M20 16.5 L26.5 6"
        stroke="#10b981"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
    </svg>
    {showText && (
      <span className="font-bold text-lg text-stone-900 tracking-tight">
        FreshCart
      </span>
    )}
  </Link>
);

export default Logo;
