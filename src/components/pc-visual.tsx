export function PcVisual({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 460 460" className={className} role="img" aria-label="Illustration schématique d'une configuration PC">
      <defs>
        <linearGradient id="caseBody" x1="90" y1="40" x2="390" y2="430" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1B2434" /><stop offset="1" stopColor="#0C121C" />
        </linearGradient>
        <linearGradient id="glass" x1="120" y1="70" x2="350" y2="380" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2A3550" stopOpacity=".72" /><stop offset="1" stopColor="#0A101A" stopOpacity=".35" />
        </linearGradient>
        <linearGradient id="gpuGlow" x1="150" y1="280" x2="340" y2="310" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6366F1" /><stop offset=".6" stopColor="#22D3EE" /><stop offset="1" stopColor="#818CF8" />
        </linearGradient>
        <linearGradient id="fanGradient" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#334155" /><stop offset="1" stopColor="#111827" />
        </linearGradient>
        <radialGradient id="aura" cx="50%" cy="50%" r="50%">
          <stop stopColor="#6366F1" stopOpacity=".5" /><stop offset="1" stopColor="#6366F1" stopOpacity="0" />
        </radialGradient>
        <filter id="blurGlow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="14" /></filter>
      </defs>
      <ellipse cx="230" cy="422" rx="160" ry="18" fill="#000" opacity=".38" />
      <circle cx="230" cy="230" r="190" fill="url(#aura)" opacity=".55" />
      <g transform="rotate(-2 230 230)">
        <rect x="117" y="44" width="230" height="370" rx="26" fill="url(#caseBody)" stroke="#334155" strokeWidth="1.4" />
        <rect x="129" y="58" width="207" height="340" rx="17" fill="url(#glass)" stroke="#46536A" strokeOpacity=".5" />
        <rect x="130" y="58" width="207" height="340" rx="17" fill="none" stroke="#94A3B8" strokeOpacity=".12" />
        <rect x="118" y="55" width="34" height="348" rx="13" fill="#0D1420" />
        {[86, 137, 188, 284, 335, 386].map((cy) => (
          <g key={cy}>
            <circle cx="135" cy={cy} r="11" fill="#111C2D" stroke="#334155" strokeWidth="1" />
            <circle cx="135" cy={cy} r="6" fill="none" stroke="#22D3EE" strokeOpacity=".35" strokeWidth="1" />
          </g>
        ))}
        <rect x="163" y="82" width="132" height="86" rx="8" fill="#111B2A" stroke="#374151" strokeWidth="1" />
        <rect x="172" y="90" width="48" height="30" rx="4" fill="#1E293B" stroke="#475569" strokeWidth=".7" />
        <rect x="228" y="90" width="56" height="6" rx="3" fill="#334155" />
        <rect x="228" y="101" width="40" height="5" rx="2.5" fill="#293548" />
        <rect x="228" y="112" width="48" height="5" rx="2.5" fill="#293548" />
        <rect x="172" y="128" width="112" height="5" rx="2.5" fill="#263347" />
        <rect x="172" y="139" width="80" height="5" rx="2.5" fill="#263347" />
        <rect x="172" y="150" width="96" height="5" rx="2.5" fill="#263347" />
        <circle cx="305" cy="101" r="19" fill="#0E1725" stroke="#3B4A61" strokeWidth="1" />
        <circle cx="305" cy="101" r="12" fill="none" stroke="#6366F1" strokeOpacity=".55" strokeWidth="1.2" />
        <circle cx="305" cy="101" r="4" fill="#22D3EE" opacity=".9" />
        <g>
          <rect x="162" y="191" width="142" height="72" rx="7" fill="#0C1420" stroke="#26364B" strokeWidth="1.1" />
          <circle cx="205" cy="227" r="28" fill="url(#fanGradient)" stroke="#475569" strokeWidth="1.2" />
          <circle cx="205" cy="227" r="21" fill="none" stroke="#6366F1" strokeOpacity=".35" />
          <g transform="translate(205 227)">
            <path d="M0-17c8 3 12 8 14 15-7-1-12-4-14-15Z" fill="#334155" />
            <path d="M15 6c-4 7-9 10-16 10 2-7 5-11 16-10Z" fill="#334155" />
            <path d="M-13 10c-6-4-8-9-7-16 6 2 10 6 7 16Z" fill="#334155" />
            <circle r="4" fill="#22D3EE" opacity=".7" />
          </g>
          <rect x="244" y="207" width="49" height="36" rx="3" fill="#0A121D" stroke="#334155" strokeWidth=".8" />
          <rect x="244" y="207" width="49" height="36" rx="3" fill="url(#gpuGlow)" opacity=".12" />
          <circle cx="284" cy="225" r="5" fill="#22D3EE" opacity=".5" />
        </g>
        <g>
          <rect x="159" y="281" width="198" height="46" rx="7" fill="#0B1320" stroke="#334155" strokeWidth="1.2" />
          <path d="M168 300h164" stroke="url(#gpuGlow)" strokeWidth="2.5" strokeLinecap="round" opacity=".9" />
          <path d="M168 308h120" stroke="#475569" strokeWidth="1.5" strokeLinecap="round" opacity=".6" />
          <circle cx="333" cy="303" r="11" fill="#0F1A29" stroke="#475569" />
          <circle cx="333" cy="303" r="6" fill="none" stroke="url(#gpuGlow)" strokeWidth="1.4" />
          <rect x="170" y="315" width="38" height="3" rx="1.5" fill="#334155" />
        </g>
        <g>
          <rect x="162" y="341" width="196" height="28" rx="5" fill="#0C1623" stroke="#2B3A50" />
          <path d="M180 349h120M180 356h80M180 363h96" stroke="#334155" strokeWidth="1.6" strokeLinecap="round" />
        </g>
        <rect x="110" y="58" width="2" height="342" rx="1" fill="#22D3EE" opacity=".25" />
        <circle cx="337" cy="70" r="3.2" fill="#22C55E" />
      </g>
      <g opacity=".9">
        <rect x="51" y="82" width="96" height="42" rx="10" fill="#0F1724" stroke="#334155" opacity=".95" />
        <text x="63" y="99" fill="#94A3B8" fontSize="8" fontFamily="monospace">GPU · 12 Go</text>
        <text x="63" y="114" fill="#F8FAFC" fontSize="11" fontWeight="600">RTX 4070 Super</text>
        <rect x="322" y="338" width="102" height="42" rx="10" fill="#0F1724" stroke="#334155" />
        <text x="334" y="355" fill="#94A3B8" fontSize="8" fontFamily="monospace">CONSOMMATION</text>
        <text x="334" y="370" fill="#22D3EE" fontSize="11" fontWeight="600">≈ 420 W</text>
      </g>
    </svg>
  );
}
