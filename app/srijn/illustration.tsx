export function Illustration() {
  return (
    <svg
      className="ecosystem"
      viewBox="0 0 560 520"
      role="img"
      aria-label="A booking website grows into a mobile app, an operations dashboard and an AI assistant"
    >
      <defs>
        <pattern id="dots" width="19" height="19" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r=".85" fill="#a6dacd" opacity=".35" />
        </pattern>
        <linearGradient id="chart" x2="0" y2="1">
          <stop stopColor="#63bfaa" stopOpacity=".5" />
          <stop offset="1" stopColor="#63bfaa" stopOpacity="0" />
        </linearGradient>
        <filter id="shadow" x="-30%" y="-30%" width="170%" height="180%">
          <feDropShadow dx="0" dy="12" stdDeviation="12" floodOpacity=".28" />
        </filter>
      </defs>
      <rect width="560" height="520" rx="32" fill="#103c44" />
      <rect width="560" height="520" rx="32" fill="url(#dots)" />
      {[180, 220, 260].map((r) => (
        <circle key={r} cx="280" cy="260" r={r} fill="none" stroke="#95c8bc" opacity=".17" />
      ))}
      <g stroke="#f4b08f" strokeDasharray="4 6" fill="none" strokeWidth="1.5">
        <path d="M325 104H459V230M65 240V375H303M430 385V459H184" />
      </g>
      <g transform="translate(56 65)" filter="url(#shadow)">
        <rect width="330" height="218" rx="13" fill="#fffaf2" />
        {[16, 26, 36].map((x) => (
          <circle key={x} cx={x} cy="14" r="3" fill="#bb795b" />
        ))}
        <path d="M0 28H330" stroke="#ddd6ca" />
        <text x="21" y="55" fontWeight="bold" fontSize="12" letterSpacing="2">
          CEDAR COVE
        </text>
        <path d="M211 50h27m10 0h24m10 0h26" stroke="#829d98" strokeWidth="3" />
        <rect x="18" y="70" width="294" height="126" rx="6" fill="#f3dec6" />
        <circle cx="253" cy="105" r="23" fill="#e99a71" />
        <path d="M130 196L215 116L239 135L287 94L312 115V196" fill="#92b2a5" />
        <path d="M168 196L260 122L312 164V196" fill="#407775" />
        <path d="M214 196L312 141V196" fill="#12424a" />
        <text x="34" y="109" fontFamily="Georgia" fontSize="21">
          Stay a little
          <tspan x="34" dy="24" fontStyle="italic">
            longer.
          </tspan>
        </text>
        <rect x="34" y="151" width="83" height="24" rx="12" fill="#103c44" />
        <text x="47" y="167" fontSize="10" fill="white">
          Book a stay
        </text>
      </g>
      <g transform="translate(365 136)" filter="url(#shadow)">
        <rect width="140" height="266" rx="24" fill="#09282f" stroke="#9ebeb5" strokeWidth="2" />
        <rect x="6" y="6" width="128" height="254" rx="19" fill="#fffaf2" />
        <rect x="51" y="11" width="38" height="6" rx="3" />
        <text x="19" y="48" fontSize="15" fontWeight="bold">
          Your stay
        </text>
        <rect x="18" y="62" width="104" height="70" rx="6" fill="#f3dec6" />
        <circle cx="84" cy="83" r="11" fill="#e99a71" />
        <path d="M18 118L49 83L96 132H18" fill="#729f94" />
        <path d="M39 132L106 88L122 103V132" fill="#266063" />
        <text x="18" y="156" fontSize="12" fontWeight="bold">
          Cedar Suite
        </text>
        <text x="18" y="178" fontSize="11">
          12 – 15 Mar
        </text>
        <rect x="18" y="199" width="104" height="32" rx="16" fill="#103c44" />
        <text x="37" y="219" fontSize="11" fill="white">
          View details
        </text>
      </g>
      <g transform="translate(111 253)" filter="url(#shadow)">
        <rect width="264" height="171" rx="15" fill="#fff" />
        <text x="20" y="29" fontSize="13">
          Bookings
        </text>
        <text x="20" y="61" fontSize="26" fontWeight="bold">
          128
        </text>
        <rect x="188" y="17" width="57" height="25" rx="12" fill="#d2ede2" />
        <text x="201" y="34" fontSize="12">
          +18%
        </text>
        {[80, 110, 140].map((y) => (
          <path key={y} d={`M20 ${y}h224`} stroke="#d7e4df" />
        ))}
        <path d="M20 131L52 112L80 120L121 83L155 95L191 68L215 80L244 55V144H20" fill="url(#chart)" />
        <path
          d="M20 131L52 112L80 120L121 83L155 95L191 68L215 80L244 55"
          stroke="#176a64"
          strokeWidth="3"
          fill="none"
        />
      </g>
      <g transform="translate(277 393)" filter="url(#shadow)">
        <rect width="210" height="62" rx="31" fill="#f8c0a0" />
        <path d="M33 12Q35 29 51 31Q35 33 33 50Q31 33 15 31Q31 29 33 12" />
        <text x="61" y="37" fontWeight="bold" fontSize="17">
          AI assistant
        </text>
        {[167, 174, 181, 188].map((x, i) => (
          <path
            key={x}
            d={`M${x} ${[26, 19, 22, 27][i]}V${[36, 43, 40, 35][i]}`}
            stroke="#103c44"
            strokeWidth="3"
            strokeLinecap="round"
          />
        ))}
      </g>
    </svg>
  );
}
