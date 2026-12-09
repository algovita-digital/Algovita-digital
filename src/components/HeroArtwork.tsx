type HeroArtworkProps = {
  className?: string;
};

export default function HeroArtwork({ className = "" }: HeroArtworkProps) {
  return (
    <div className={`hero-artwork motion-float relative isolate mx-auto w-full max-w-[640px] ${className}`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[12%] -z-10 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(77,162,255,0.24)_0%,rgba(92,74,222,0.12)_48%,transparent_74%)] blur-3xl"
      />
      <svg
        aria-labelledby="hero-artwork-title hero-artwork-description"
        className="relative z-10 block h-auto w-full overflow-visible drop-shadow-xl"
        role="img"
        viewBox="0 0 640 560"
        xmlns="http://www.w3.org/2000/svg"
      >
        <title id="hero-artwork-title">Algovita Digital project dashboard</title>
        <desc id="hero-artwork-description">
          A website dashboard, growth chart, and connected AI automation nodes.
        </desc>
        <defs>
          <radialGradient id="hero-artwork-glow">
            <stop stopColor="#4da2ff" stopOpacity=".32" />
            <stop offset="1" stopColor="#4da2ff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="hero-panel-fill" x1="86" x2="526" y1="66" y2="438" gradientUnits="userSpaceOnUse">
            <stop stopColor="#fff" />
            <stop offset="1" stopColor="#f4f8ff" />
          </linearGradient>
          <linearGradient id="hero-chart-fill" x1="365" x2="365" y1="266" y2="374" gradientUnits="userSpaceOnUse">
            <stop stopColor="#4da2ff" stopOpacity=".32" />
            <stop offset="1" stopColor="#4da2ff" stopOpacity="0" />
          </linearGradient>
          <filter id="hero-panel-shadow" width="1.3" height="1.4" x="-.15" y="-.15">
            <feGaussianBlur in="SourceAlpha" stdDeviation="10" />
            <feOffset dy="14" />
            <feComponentTransfer>
              <feFuncA slope=".16" type="linear" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <circle cx="340" cy="274" r="238" fill="url(#hero-artwork-glow)" />
        <circle cx="340" cy="274" r="217" fill="none" stroke="#28629b" strokeOpacity=".12" />
        <circle cx="340" cy="274" r="188" fill="none" stroke="#5c4ade" strokeDasharray="3 10" strokeOpacity=".22" />

        <g filter="url(#hero-panel-shadow)">
          <rect x="88" y="72" width="446" height="356" rx="22" fill="url(#hero-panel-fill)" stroke="#111" strokeWidth="2" />
          <path d="M110 72h402a22 22 0 0 1 22 22v42H88V94a22 22 0 0 1 22-22Z" fill="#fff" stroke="#111" strokeWidth="2" />
          <circle cx="112" cy="103" r="5" fill="#fb4903" />
          <circle cx="130" cy="103" r="5" fill="#ffd731" />
          <circle cx="148" cy="103" r="5" fill="#55db9c" />
          <rect x="184" y="93" width="220" height="19" rx="9.5" fill="#e9e9e9" />
          <circle cx="197" cy="102.5" r="3" fill="#9299a3" />
          <path d="M210 103h106" stroke="#9299a3" strokeLinecap="round" strokeWidth="3" />

          <text x="116" y="168" fill="#5c4ade" fontFamily="Arial, sans-serif" fontSize="10" fontWeight="700" letterSpacing="2.1">
            DIGITAL GROWTH STUDIO
          </text>
          <text x="116" y="202" fill="#111" fontFamily="Arial, sans-serif" fontSize="23" fontWeight="700">
            Build. Automate. Grow.
          </text>
          <text x="116" y="222" fill="#5d6470" fontFamily="Arial, sans-serif" fontSize="11">
            One connected system for your next big idea.
          </text>

          <rect x="116" y="245" width="184" height="148" rx="13" fill="#fff" stroke="#d7e0ec" />
          <text x="132" y="268" fill="#636b78" fontFamily="Arial, sans-serif" fontSize="9" fontWeight="700" letterSpacing="1.2">
            PROJECT PERFORMANCE
          </text>
          <text x="132" y="297" fill="#111" fontFamily="Arial, sans-serif" fontSize="23" fontWeight="700">
            +42%
          </text>
          <rect x="190" y="281" width="43" height="18" rx="9" fill="#dff6eb" />
          <path d="m201 292 4-4 4 4m-4-4v8" fill="none" stroke="#18804b" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <text x="212" y="294" fill="#18804b" fontFamily="Arial, sans-serif" fontSize="8" fontWeight="700">
            GROWTH
          </text>
          <path d="M132 367v-22m27 22v-40m27 40v-28m27 28v-53m27 53v-36m27 36v-49" stroke="#c9ddf3" strokeLinecap="round" strokeWidth="9" />
          <path d="M132 355c15-4 16-22 29-20s15 12 27 5 15-24 27-19 15 16 27 9 15-19 25-24" fill="none" stroke="#4da2ff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
          <circle cx="267" cy="306" r="4" fill="#fff" stroke="#4da2ff" strokeWidth="2" />

          <rect x="316" y="245" width="194" height="148" rx="13" fill="#f3f7fd" stroke="#d7e0ec" />
          <text x="334" y="268" fill="#636b78" fontFamily="Arial, sans-serif" fontSize="9" fontWeight="700" letterSpacing="1.2">
            AUTOMATION FLOW
          </text>
          <rect x="334" y="286" width="68" height="30" rx="8" fill="#fff" stroke="#cbd6e4" />
          <circle cx="347" cy="301" r="5" fill="#fb4903" />
          <text x="358" y="304" fill="#252a33" fontFamily="Arial, sans-serif" fontSize="8" fontWeight="700">
            New lead
          </text>
          <path d="M402 301h24m0 0-5-5m5 5-5 5" fill="none" stroke="#8794a5" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <rect x="429" y="286" width="64" height="30" rx="8" fill="#eeeaff" stroke="#c8bdfa" />
          <circle cx="442" cy="301" r="5" fill="#5c4ade" />
          <text x="453" y="304" fill="#252a33" fontFamily="Arial, sans-serif" fontSize="8" fontWeight="700">
            AI reply
          </text>

          <rect x="334" y="332" width="159" height="42" rx="9" fill="#fff" stroke="#d7e0ec" />
          <circle cx="351" cy="353" r="8" fill="#e1f8ed" />
          <path d="m347 353 3 3 5-6" fill="none" stroke="#18804b" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" />
          <text x="367" y="351" fill="#252a33" fontFamily="Arial, sans-serif" fontSize="9" fontWeight="700">
            Follow-up scheduled
          </text>
          <text x="367" y="364" fill="#737c89" fontFamily="Arial, sans-serif" fontSize="8">
            Running automatically
          </text>
        </g>

        <g filter="url(#hero-panel-shadow)">
          <rect x="342" y="420" width="202" height="63" rx="15" fill="#fff" stroke="#111" strokeWidth="1.5" />
          <rect x="356" y="434" width="34" height="34" rx="10" fill="#5c4ade" />
          <path d="M373 441v3m-7 4h14m-12-4a5 5 0 0 0-1 3v4a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-4a5 5 0 0 0-1-3m-8 7h.01m6 0h.01" fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
          <text x="400" y="449" fill="#111" fontFamily="Arial, sans-serif" fontSize="10" fontWeight="700">
            AI assistant
          </text>
          <circle cx="405" cy="463" r="3" fill="#55db9c" />
          <text x="414" y="466" fill="#5d6470" fontFamily="Arial, sans-serif" fontSize="9">
            Online and responding
          </text>
        </g>

        <g filter="url(#hero-panel-shadow)">
          <rect x="32" y="303" width="152" height="65" rx="15" fill="#fff" stroke="#111" strokeWidth="1.5" />
          <rect x="45" y="317" width="35" height="35" rx="10" fill="#4da2ff" />
          <path d="m57 328-5 4 5 4m11-8 5 4-5 4m-3-7-3 10" fill="none" stroke="#111" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" />
          <text x="90" y="332" fill="#111" fontFamily="Arial, sans-serif" fontSize="9" fontWeight="700">
            Custom web
          </text>
          <text x="90" y="346" fill="#111" fontFamily="Arial, sans-serif" fontSize="9" fontWeight="700">
            experiences
          </text>
        </g>

        <circle cx="548" cy="174" r="7" fill="#ffd731" stroke="#111" strokeWidth="1.5" />
        <path d="M80 442v18m-9-9h18" stroke="#fb4903" strokeLinecap="round" strokeWidth="3" />
      </svg>
    </div>
  );
}
