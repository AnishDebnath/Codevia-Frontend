export function FindFriendsSvg() {
  return (
    <svg
      viewBox="0 0 320 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
      aria-hidden="true"
    >
      {/* Background globe */}
      <circle cx="160" cy="130" r="82" fill="#2A3446" opacity="0.92" />
      <path
        d="M108 98c10-6 22-4 28 4 6 8 2 18-6 24-8 6-6 18-16 20-10 2-18-8-18-20 0-12 2-22 12-28Zm78-16c14-2 28 8 34 22 4 10-2 20-12 22-10 2-16 12-12 22 4 10-4 20-16 20-14 0-22-12-20-26 2-14 6-24 2-36-2-10 10-22 24-24Zm-38 86c10-4 22 2 26 12 4 10-2 22-14 24-12 2-22-6-22-18 0-8 2-14 10-18Z"
        fill="#475569"
        opacity="0.55"
      />

      {/* Connector lines */}
      <g stroke="#0858D8" strokeWidth="1.8" strokeDasharray="4 4" opacity="0.65">
        <line x1="92" y1="86" x2="160" y2="128" />
        <line x1="228" y1="80" x2="160" y2="128" />
        <line x1="100" y1="184" x2="160" y2="128" />
        <line x1="226" y1="182" x2="160" y2="128" />
        <line x1="92" y1="86" x2="228" y2="80" />
      </g>

      {/* Top-left friend node */}
      <g transform="translate(86, 82)">
        <circle r="34" fill="#FFFFFF" stroke="#0858D8" strokeWidth="2" />
        <clipPath id="ff-tl">
          <circle r="32" />
        </clipPath>
        <g clipPath="url(#ff-tl)">
          <circle cx="-12" cy="-22" r="8" fill="#172033" />
          <path d="M-24 34c2-20 12-30 24-30s22 10 24 30H-24Z" fill="#DCE8FC" />
          <rect x="6" y="-4" width="12" height="18" rx="2.5" fill="#172033" transform="rotate(14 12 5)" />
          <circle cx="-2" cy="-10" r="10" fill="#B67B5B" />
          <path d="M-12-10c0-8 5-13 12-13 6 0 11 4 12 11-4-3-9-4-15-3-3 1-6 3-9 5Z" fill="#172033" />
          <path d="M-16 8c6-4 14-2 22 4l4 8-10 4-16-16Z" fill="#B67B5B" />
        </g>
      </g>

      {/* Top-right friend node */}
      <g transform="translate(230, 76)">
        <circle r="33" fill="#FFFFFF" stroke="#F87508" strokeWidth="2" />
        <clipPath id="ff-tr">
          <circle r="31" />
        </clipPath>
        <g clipPath="url(#ff-tr)">
          <path d="M-22 34c2-20 12-30 24-30s20 10 22 30H-22Z" fill="#FFAA18" />
          <path d="M-14-14c2-10 10-16 20-14 8 2 14 10 14 22l-6 14h-6l-4-16-18-6Z" fill="#172033" />
          <circle cx="0" cy="-10" r="10" fill="#E6A984" />
          <rect x="-18" y="-2" width="12" height="18" rx="2.5" fill="#172033" transform="rotate(-14 -12 7)" />
          <path d="M12 6c-6-2-14 0-20 6l-4 8 10 2 14-16Z" fill="#E6A984" />
        </g>
      </g>

      {/* Center friend node */}
      <g transform="translate(160, 128)">
        <circle r="39" fill="#FFFFFF" stroke="#0858D8" strokeWidth="2.5" />
        <clipPath id="ff-c">
          <circle r="37" />
        </clipPath>
        <g clipPath="url(#ff-c)">
          <path d="M-26 40c2-22 14-34 26-34s24 12 26 34H-26Z" fill="#0858D8" />
          <path d="M-10 4c4 6 16 6 20 0" stroke="#0878F8" strokeWidth="4" strokeLinecap="round" />
          <circle cx="0" cy="-12" r="12" fill="#E8B28E" />
          <path d="M-12-12c0-8 5-14 12-14s12 6 12 13c-5-4-12-5-18-3l-6 4Z" fill="#172033" />
          <rect x="6" y="4" width="18" height="22" rx="3" fill="#EDF1F7" stroke="#172033" strokeWidth="1.5" transform="rotate(-10 15 15)" />
          <circle cx="20" cy="-4" r="7" fill="#F87508" />
          <circle cx="17.5" cy="-4" r="1.1" fill="#FFFFFF" />
          <circle cx="20" cy="-4" r="1.1" fill="#FFFFFF" />
          <circle cx="22.5" cy="-4" r="1.1" fill="#FFFFFF" />
        </g>
      </g>

      {/* Bottom-left friend node (laptop) */}
      <g transform="translate(96, 184)">
        <circle r="33" fill="#FFFFFF" stroke="#0878F8" strokeWidth="2" />
        <clipPath id="ff-bl">
          <circle r="31" />
        </clipPath>
        <g clipPath="url(#ff-bl)">
          <path d="M-24 34c2-18 12-28 24-28s22 10 24 28H-24Z" fill="#0878F8" />
          <circle cx="0" cy="-10" r="10" fill="#B67B5B" />
          <path d="M-10-12c0-7 5-12 10-12s10 4 10 11c-4-3-12-4-20 1Z" fill="#172033" />
          <rect x="-18" y="8" width="36" height="20" rx="2.5" fill="#DCE4F0" stroke="#172033" strokeWidth="1.4" />
          <rect x="-14" y="12" width="28" height="3" rx="1.5" fill="#0858D8" opacity="0.4" />
        </g>
      </g>

      {/* Bottom-right friend node */}
      <g transform="translate(226, 182)">
        <circle r="32" fill="#FFFFFF" stroke="#F87508" strokeWidth="2" />
        <clipPath id="ff-br">
          <circle r="30" />
        </clipPath>
        <g clipPath="url(#ff-br)">
          <path d="M-22 32c2-18 12-28 22-28s20 10 22 28H-22Z" fill="#F87508" />
          <circle cx="0" cy="-10" r="10" fill="#C98A63" />
          <path d="M-10-12c2-8 10-12 18-8 4 2 6 8 6 14l-6-4-10-4-8 2Z" fill="#172033" />
          <rect x="-6" y="4" width="12" height="18" rx="2.5" fill="#172033" />
        </g>
      </g>

      {/* Accent floating dots */}
      <circle cx="48" cy="134" r="4" fill="#F87508" />
      <circle cx="274" cy="128" r="5" fill="#0858D8" />
      <circle cx="160" cy="36" r="3.5" fill="#FFAA18" />
    </svg>
  );
}

export function MeetPeopleSvg() {
  return (
    <svg
      viewBox="0 0 320 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
      aria-hidden="true"
    >
      {/* Top-left browser window */}
      <g transform="translate(36, 32)">
        <rect width="122" height="84" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.8" />
        <rect width="122" height="16" rx="8" fill="#EDF1F7" />
        <rect y="10" width="122" height="6" fill="#EDF1F7" />
        <circle cx="12" cy="8" r="2.5" fill="#F87508" />
        <circle cx="21" cy="8" r="2.5" fill="#FFAA18" />
        <circle cx="30" cy="8" r="2.5" fill="#0858D8" />
        {/* Person inside */}
        <path d="M24 84c4-22 14-34 28-34s22 12 24 34H24Z" fill="#0858D8" />
        <circle cx="52" cy="38" r="11" fill="#E8B28E" />
        <path d="M40 38c0-9 6-14 14-14 6 0 11 4 12 11-5-3-13-4-26 3Z" fill="#172033" />
        {/* Small card */}
        <rect x="82" y="42" width="28" height="20" rx="4" fill="#FFAA18" />
      </g>

      {/* Top-right browser window */}
      <g transform="translate(172, 42)">
        <rect width="116" height="82" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.8" />
        <rect width="116" height="16" rx="8" fill="#EDF1F7" />
        <rect y="10" width="116" height="6" fill="#EDF1F7" />
        <circle cx="12" cy="8" r="2.5" fill="#F87508" />
        <circle cx="21" cy="8" r="2.5" fill="#FFAA18" />
        <circle cx="30" cy="8" r="2.5" fill="#0858D8" />
        {/* Person inside */}
        <path d="M46 82c4-22 14-32 28-32s22 10 24 32H46Z" fill="#172033" />
        <circle cx="72" cy="38" r="11" fill="#B67B5B" />
        <path d="M61 36c0-7 5-12 11-12s11 5 11 11c-5-3-14-3-22 1Z" fill="#172033" />
        <rect x="16" y="46" width="32" height="22" rx="4" fill="#DCE8FC" />
      </g>

      {/* Floating chat bubble */}
      <g transform="translate(132, 118)">
        <rect width="38" height="22" rx="11" fill="#FFFFFF" stroke="#0858D8" strokeWidth="1.8" />
        <circle cx="12" cy="11" r="2" fill="#0858D8" />
        <circle cx="19" cy="11" r="2" fill="#F87508" />
        <circle cx="26" cy="11" r="2" fill="#0858D8" />
      </g>

      {/* Beanbag chair */}
      <path
        d="M52 212c-16-24-10-66 20-74 26-8 56 8 60 36 4 28-14 48-42 50-18 2-30-2-38-12Z"
        fill="#0858D8"
      />

      {/* Person lounging left with laptop */}
      <g>
        {/* Legs */}
        <path d="M98 188l34-10 30 34-14 8-22-26-26 10-2-16Z" fill="#172033" />
        <path d="M92 192l26-6 18 38-14 6-14-28-16 6v-16Z" fill="#2A3446" />
        {/* Shoes */}
        <rect x="152" y="210" width="18" height="8" rx="4" fill="#FFFFFF" stroke="#172033" strokeWidth="1.5" />
        <rect x="116" y="220" width="18" height="8" rx="4" fill="#FFFFFF" stroke="#172033" strokeWidth="1.5" />
        {/* Torso */}
        <path d="M74 148c10-6 26-2 32 10l8 28-36 10-8-26c-2-10-2-18 4-22Z" fill="#F87508" />
        {/* Head */}
        <circle cx="94" cy="134" r="12" fill="#B67B5B" />
        <path d="M82 132c0-8 5-14 12-14 6 0 11 4 12 10-6-2-14-2-24 4Z" fill="#172033" />
        {/* Laptop */}
        <rect x="104" y="156" width="32" height="20" rx="3" fill="#EDF1F7" stroke="#172033" strokeWidth="1.5" />
      </g>

      {/* Right friend handing message card */}
      <g transform="translate(174, 134)">
        <path d="M22 68c4-20 14-30 28-30s22 10 24 30H22Z" fill="#0878F8" />
        <circle cx="48" cy="26" r="11" fill="#E8B28E" />
        <path d="M36 24c0-8 5-13 12-13s12 5 12 13c-6-3-14-4-24 0Z" fill="#172033" />
        <rect x="-4" y="34" width="32" height="20" rx="4" fill="#FFAA18" transform="rotate(-12 12 44)" />
      </g>

      {/* Small plant */}
      <g transform="translate(262, 186)">
        <path d="M4 26h20l-3 18H7l-3-18Z" fill="#F87508" />
        <path d="M14 26c-6-10-10-20-6-24 4-4 8 8 6 24Z" fill="#0858D8" />
        <path d="M14 26c6-10 12-18 14-12 2 6-6 12-14 12Z" fill="#0878F8" />
      </g>

      {/* Ground line */}
      <line x1="28" y1="230" x2="292" y2="230" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function HangoutSvg() {
  return (
    <svg
      viewBox="0 0 320 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
      aria-hidden="true"
    >
      {/* Hanging plants left */}
      <g stroke="#94A3B8" strokeWidth="1.2">
        <line x1="58" y1="18" x2="58" y2="52" />
        <line x1="40" y1="18" x2="40" y2="86" />
      </g>
      <g transform="translate(46, 52)">
        <rect width="24" height="16" rx="4" fill="#0858D8" />
        <path d="M6 0c-2-8 2-12 6-6 4-6 8-2 6 6H6Z" fill="#0878F8" />
      </g>
      <g transform="translate(28, 86)">
        <rect width="24" height="16" rx="4" fill="#F87508" />
        <path d="M6 0c-2-8 2-12 6-6 4-6 8-2 6 6H6Z" fill="#FFAA18" />
      </g>

      {/* Tall phone center (video call) */}
      <g transform="translate(126, 26)">
        <rect width="74" height="140" rx="14" fill="#172033" />
        <rect x="4" y="5" width="66" height="130" rx="10" fill="#EDF1F7" />
        {/* Status notch */}
        <rect x="26" y="8" width="22" height="4" rx="2" fill="#172033" />
        {/* Header bar */}
        <rect x="8" y="16" width="58" height="20" rx="4" fill="#0858D8" />
        <text x="14" y="29" fill="#FFFFFF" fontSize="6" fontWeight="700" fontFamily="system-ui, sans-serif">
          LIVE CALL
        </text>
        {/* Friend waving */}
        <path d="M16 112c2-24 14-36 28-36s20 12 22 36H16Z" fill="#0878F8" />
        <path d="M16 86l-8-22 10-4 8 22-10 4Z" fill="#E8B28E" />
        <circle cx="42" cy="62" r="12" fill="#E8B28E" />
        <path d="M30 60c0-8 5-13 12-13s12 5 12 12c-6-3-14-3-24 1Z" fill="#172033" />
        {/* Call action pills */}
        <circle cx="24" cy="122" r="6" fill="#0858D8" />
        <circle cx="38" cy="122" r="6" fill="#DC3545" />
        <circle cx="52" cy="122" r="6" fill="#172033" />
      </g>

      {/* Secondary phone right */}
      <g transform="translate(214, 58)">
        <rect width="64" height="122" rx="12" fill="#172033" />
        <rect x="4" y="4" width="56" height="114" rx="9" fill="#FFFFFF" />
        <rect x="22" y="7" width="20" height="3.5" rx="2" fill="#172033" />
        {/* Friend inside */}
        <path d="M12 106c2-22 12-32 24-32s18 10 20 32H12Z" fill="#F87508" />
        <circle cx="34" cy="60" r="11" fill="#E8B28E" />
        <path d="M23 58c0-8 5-12 11-12s11 4 11 11c-5-3-14-3-22 1Z" fill="#172033" />
        <path d="M14 82l-8-18 8-4 8 18-8 4Z" fill="#E8B28E" />
        {/* Small heart */}
        <circle cx="48" cy="30" r="8" fill="#FFAA18" />
        <path d="M48 33s-4-2.4-4-4.6c0-1.4 1.1-2.4 2.3-2.4.7 0 1.3.4 1.7.9.4-.5 1-.9 1.7-.9 1.2 0 2.3 1 2.3 2.4 0 2.2-4 4.6-4 4.6Z" fill="#FFFFFF" />
      </g>

      {/* Beanbag left */}
      <path
        d="M54 214c-14-24-8-64 20-70 24-6 52 10 56 36 4 26-14 44-40 46-16 2-28-2-36-12Z"
        fill="#0858D8"
      />

      {/* Foreground person texting */}
      <g>
        <path d="M98 188l32-8 26 36-12 8-22-28-22 8-2-16Z" fill="#172033" />
        <rect x="148" y="212" width="16" height="8" rx="4" fill="#FFFFFF" stroke="#172033" strokeWidth="1.5" />
        <path d="M74 150c10-6 24-2 30 10l6 26-34 10-6-24c-2-10-2-18 4-22Z" fill="#EDF1F7" stroke="#CBD5E1" strokeWidth="1.5" />
        <circle cx="92" cy="136" r="11" fill="#E8B28E" />
        <path d="M81 134c0-7 5-12 11-12s11 5 11 11c-5-3-14-3-22 1Z" fill="#172033" />
        <rect x="108" y="150" width="9" height="14" rx="2" fill="#172033" transform="rotate(14 112 157)" />
      </g>

      {/* Speech bubble */}
      <g transform="translate(88, 92)">
        <rect width="34" height="20" rx="10" fill="#FFFFFF" stroke="#F87508" strokeWidth="1.8" />
        <circle cx="10" cy="10" r="2" fill="#F87508" />
        <circle cx="17" cy="10" r="2" fill="#0858D8" />
        <circle cx="24" cy="10" r="2" fill="#F87508" />
      </g>

      {/* Ground line */}
      <line x1="28" y1="226" x2="292" y2="226" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
