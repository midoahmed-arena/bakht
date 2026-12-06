/* ==========================================================================
   البخت — الرسم (SVG)
   كل الرسم متعوّد هنا: رموز السلوت ومباني الحارة.
   ========================================================================== */

var ART = {};

/* ---------------------------- رموز السلوت ---------------------------- */
ART.symbols = {

  coin: `<svg viewBox="0 0 64 64" aria-hidden="true">
    <defs>
      <radialGradient id="syCo" cx=".35" cy=".28" r=".85">
        <stop offset="0" stop-color="#fff6d0"/><stop offset=".45" stop-color="#f7c74e"/>
        <stop offset="1" stop-color="#a8681b"/>
      </radialGradient>
    </defs>
    <circle cx="32" cy="32" r="27" fill="url(#syCo)" stroke="#7a4a12" stroke-width="2.5"/>
    <circle cx="32" cy="32" r="20.5" fill="none" stroke="#8a5716" stroke-width="2" opacity=".5"/>
    <path d="M32 15.5l4.5 9.2 10.1 1.5-7.3 7.1 1.7 10.1L32 38.7l-9 4.7 1.7-10.1-7.3-7.1 10.1-1.5z" fill="#8a5716" opacity=".55"/>
    <ellipse cx="23.5" cy="20.5" rx="8" ry="4.6" fill="#fff" opacity=".4" transform="rotate(-28 23.5 20.5)"/>
  </svg>`,

  tea: `<svg viewBox="0 0 64 64" aria-hidden="true">
    <defs><linearGradient id="syTe" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#d98a35"/><stop offset="1" stop-color="#8c4a11"/>
    </linearGradient></defs>
    <ellipse cx="32" cy="57" rx="15" ry="3.6" fill="#000" opacity=".25"/>
    <path d="M21 13h22l-2.6 34.5a5 5 0 0 1-5 4.5h-6.8a5 5 0 0 1-5-4.5z" fill="#cfeeff" opacity=".45"/>
    <path d="M23.2 26h17.6l-2.1 21.4a4 4 0 0 1-4 3.6h-5.4a4 4 0 0 1-4-3.6z" fill="url(#syTe)"/>
    <ellipse cx="32" cy="26" rx="8.8" ry="2.6" fill="#e0a34f"/>
    <ellipse cx="32" cy="14" rx="11" ry="3" fill="#eaf7ff" opacity=".75"/>
    <path d="M20.5 13.5h23" stroke="#fff" stroke-width="2" opacity=".8"/>
    <rect x="17" y="51" width="30" height="6.5" rx="3.2" fill="#f6e7cb"/>
    <rect x="17" y="51" width="30" height="6.5" rx="3.2" fill="none" stroke="#cbb187" stroke-width="1.2"/>
    <path d="M28 9c0-3 3.4-3.4 3.4-6M35 9c0-3 3.4-3.4 3.4-6" stroke="#fff" stroke-width="1.8" opacity=".5" fill="none" stroke-linecap="round"/>
  </svg>`,

  pyramids: `<svg viewBox="0 0 64 64" aria-hidden="true">
    <defs>
      <linearGradient id="syPyA" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#f6dfae"/><stop offset=".55" stop-color="#dcb46e"/><stop offset="1" stop-color="#a97c3c"/>
      </linearGradient>
      <linearGradient id="syPyB" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#c79a52"/><stop offset="1" stop-color="#8d5f28"/>
      </linearGradient>
    </defs>
    <circle cx="45" cy="17" r="8" fill="#f7c74e" opacity=".9"/>
    <ellipse cx="32" cy="55" rx="27" ry="5" fill="#000" opacity=".22"/>
    <path d="M8 54l13-26 13 26z" fill="url(#syPyB)"/>
    <path d="M8 54l13-26 2 4-11 22z" fill="#e6c68a" opacity=".55"/>
    <path d="M24 54l17-34 17 34z" fill="url(#syPyA)"/>
    <path d="M41 20l17 34H44z" fill="url(#syPyB)" opacity=".85"/>
    <path d="M50 54l7-14 7 14z" fill="url(#syPyB)" opacity=".9"/>
  </svg>`,

  cat: `<svg viewBox="0 0 64 64" aria-hidden="true">
    <ellipse cx="32" cy="57" rx="14" ry="3.4" fill="#000" opacity=".22"/>
    <path d="M13.5 27 16 11l13 7.6h6L48 11l2.5 16c1.6 12.4-6.6 25-18.5 25S11.9 39.4 13.5 27z" fill="#2c2c36"/>
    <path d="M17.4 24.4 18.6 14l8.4 5.6z" fill="#3d3d4a"/>
    <path d="M46.6 24.4 45.4 14l-8.4 5.6z" fill="#3d3d4a"/>
    <ellipse cx="24" cy="33" rx="4.1" ry="4.9" fill="#f8ca55"/>
    <ellipse cx="40" cy="33" rx="4.1" ry="4.9" fill="#f8ca55"/>
    <ellipse cx="24" cy="33.6" rx="1.7" ry="3.8" fill="#171717"/>
    <ellipse cx="40" cy="33.6" rx="1.7" ry="3.8" fill="#171717"/>
    <circle cx="25.4" cy="31.6" r="1" fill="#fff" opacity=".85"/>
    <circle cx="41.4" cy="31.6" r="1" fill="#fff" opacity=".85"/>
    <path d="M32 40.4l-3.2 2.2h6.4z" fill="#ef9d9d"/>
    <path d="M32 43.4c-1.6 2.2-5.2 2.2-6.6 0M32 43.4c1.6 2.2 5.2 2.2 6.6 0" stroke="#efe7d6" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    <path d="M14.5 37h-7M15 41l-6.6 2.4M49.5 37h7M49 41l6.6 2.4" stroke="#efe7d6" stroke-width="1.3" opacity=".7" stroke-linecap="round"/>
  </svg>`,

  fish: `<svg viewBox="0 0 64 64" aria-hidden="true">
    <defs><linearGradient id="syFi" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#9fdbe6"/><stop offset="1" stop-color="#3f8fa6"/>
    </linearGradient></defs>
    <path d="M9 33c7-11 22-15 33-8.4L55 17l-3.6 16L55 49l-13-7.6C31 48 16 44 9 33z" fill="url(#syFi)"/>
    <path d="M9 33c7-11 22-15 33-8.4v16.8C31 48 16 44 9 33z" fill="#bfeaf2" opacity=".45"/>
    <path d="M20 22c4 5 4 17 0 22M28 20c5 6 5 20 0 26M36 20c5 6 5 20 0 26" stroke="#2f7186" stroke-width="1.6" fill="none" opacity=".55"/>
    <circle cx="17.5" cy="31" r="3" fill="#fff"/>
    <circle cx="17.5" cy="31" r="1.5" fill="#153040"/>
    <path d="M24 26c6-4 12-4 16 0" stroke="#2f7186" stroke-width="1.4" fill="none" opacity=".5"/>
  </svg>`,

  eye: `<svg viewBox="0 0 64 64" aria-hidden="true">
    <defs>
      <radialGradient id="syEy" cx=".38" cy=".32" r=".8">
        <stop offset="0" stop-color="#7fc4ef"/><stop offset=".6" stop-color="#1f6bb0"/><stop offset="1" stop-color="#123a63"/>
      </radialGradient>
    </defs>
    <circle cx="32" cy="32" r="26" fill="url(#syEy)" stroke="#0d2b4a" stroke-width="2"/>
    <circle cx="32" cy="32" r="18.5" fill="none" stroke="#bfe6ff" stroke-width="1.6" opacity=".55"/>
    <circle cx="32" cy="32" r="11" fill="#eaf7ff"/>
    <circle cx="32" cy="32" r="6.4" fill="#123a63"/>
    <circle cx="29.6" cy="29.4" r="2.4" fill="#fff" opacity=".95"/>
    <path d="M14 44c6-3 12-3 18 0M32 44c6-3 12-3 18 0" stroke="#bfe6ff" stroke-width="1.6" opacity=".45" fill="none"/>
  </svg>`,

  lantern: `<svg viewBox="0 0 64 64" aria-hidden="true">
    <defs>
      <radialGradient id="syLa" cx=".5" cy=".55" r=".6">
        <stop offset="0" stop-color="#ffe9a8"/><stop offset="1" stop-color="#f3a52b"/>
      </radialGradient>
    </defs>
    <circle cx="32" cy="34" r="22" fill="#ffcf6a" opacity=".18"/>
    <path d="M32 3v7" stroke="#c9962f" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M25 10h14l-2 5H27z" fill="#d9a53a"/>
    <path d="M20 15h24l-3 6H23z" fill="#b8862c"/>
    <rect x="22" y="21" width="20" height="24" rx="3" fill="url(#syLa)" stroke="#b8862c" stroke-width="2"/>
    <path d="M32 21v24M22 33h20" stroke="#b8862c" stroke-width="1.6" opacity=".8"/>
    <path d="M18 21h28" stroke="#d9a53a" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M23 45h18l-2 5H25z" fill="#b8862c"/>
    <path d="M28 50h8v4a4 4 0 0 1-8 0z" fill="#d9a53a"/>
    <path d="M32 33c3.4 3.4 3.4 7.6 0 9.6-3.4-2-3.4-6.2 0-9.6z" fill="#fff8dd"/>
  </svg>`,

  crescent: `<svg viewBox="0 0 64 64" aria-hidden="true">
    <defs>
      <linearGradient id="syCr" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fff8dd"/><stop offset=".5" stop-color="#f9d15f"/><stop offset="1" stop-color="#c58a1f"/>
      </linearGradient>
      <mask id="syCrM">
        <rect width="64" height="64" fill="#000"/>
        <circle cx="30" cy="34" r="21" fill="#fff"/>
        <circle cx="40.5" cy="28.5" r="17.5" fill="#000"/>
      </mask>
    </defs>
    <circle cx="32" cy="34" r="26" fill="#f7c74e" opacity=".1"/>
    <rect width="64" height="64" fill="url(#syCr)" mask="url(#syCrM)"/>
    <path d="M49 16l1.9 4.7 4.7 1.9-4.7 1.9-1.9 4.7-1.9-4.7-4.7-1.9 4.7-1.9z" fill="#fff3c2"/>
    <circle cx="53" cy="37" r="1.8" fill="#fff3c2" opacity=".9"/>
  </svg>`
};

/* ---------------------------- مباني الحارة ---------------------------- */
/* كل مبنى في viewBox 0 0 140 150، والأرض عند y=148. */

ART.buildings = {

  koshk: `<svg viewBox="0 0 140 150" aria-hidden="true">
    <ellipse cx="70" cy="146" rx="47" ry="7" fill="#000" opacity=".3"/>
    <rect x="30" y="60" width="80" height="86" rx="4" fill="#dda862"/>
    <rect x="30" y="60" width="26" height="86" rx="4" fill="#c68f4c" opacity=".55"/>
    <rect x="26" y="44" width="88" height="22" rx="6" fill="#1f6f68" stroke="#0d4a45" stroke-width="2.5"/>
    <rect x="32" y="50" width="76" height="4" rx="2" fill="#f4d488" opacity=".65"/>
    <path d="M22 64h96l-7 16H29z" fill="#dd4a3c"/>
    <path d="M34 64h12l-4 16H30zM58 64h12l-3 16H55zM82 64h12l-2 16H80zM106 64h10l-1 16h-11z" fill="#f7ecd8"/>
    <circle cx="70" cy="86" r="14" fill="#ffb347" opacity=".25"/>
    <circle cx="70" cy="86" r="3.4" fill="#ffe9a8"/>
    <rect x="40" y="88" width="44" height="30" rx="3" fill="#241608"/>
    <rect x="40" y="88" width="44" height="30" rx="3" fill="none" stroke="#8a5f2c" stroke-width="2"/>
    <rect x="44" y="94" width="36" height="4" rx="2" fill="#5d3a17"/>
    <rect x="46" y="100" width="7" height="12" rx="1.5" fill="#e8563f"/>
    <rect x="56" y="100" width="7" height="12" rx="1.5" fill="#f0b429"/>
    <rect x="66" y="100" width="7" height="12" rx="1.5" fill="#3fa796"/>
    <rect x="94" y="94" width="16" height="36" rx="3" fill="#cfe3e8" stroke="#7f9aa2" stroke-width="2"/>
    <rect x="94" y="94" width="16" height="8" rx="2" fill="#e0483c"/>
    <path d="M70 120v26" stroke="#a06f33" stroke-width="3"/>
    <circle cx="49" cy="126" r="3.4" fill="#f4d488"/>
  </svg>`,

  house: `<svg viewBox="0 0 140 150" aria-hidden="true">
    <ellipse cx="70" cy="146" rx="44" ry="7" fill="#000" opacity=".3"/>
    <rect x="32" y="36" width="76" height="110" rx="3" fill="#e2b985"/>
    <rect x="32" y="36" width="24" height="110" fill="#cb9f68" opacity=".5"/>
    <rect x="30" y="30" width="80" height="10" rx="3" fill="#b98a55"/>
    <path d="M26 30h88l-4-8H30z" fill="#a5784a"/>
    <ellipse cx="54" cy="60" rx="18" ry="20" fill="#ffb347" opacity=".22"/>
    <ellipse cx="86" cy="60" rx="18" ry="20" fill="#ffb347" opacity=".2"/>
    <rect x="44" y="48" width="20" height="24" rx="2" fill="#ffcf7a" stroke="#7a4a12" stroke-width="1.8"/>
    <rect x="76" y="48" width="20" height="24" rx="2" fill="#ffd88a" stroke="#7a4a12" stroke-width="1.8"/>
    <path d="M54 48v24M44 60h20M86 48v24M76 60h20" stroke="#8a5a2f" stroke-width="1.6"/>
    <rect x="40" y="80" width="60" height="18" rx="3" fill="#6b4223"/>
    <rect x="40" y="80" width="60" height="4" rx="2" fill="#8d5c33"/>
    <rect x="44" y="84" width="52" height="14" fill="#8c5f36"/>
    <path d="M46 84v14M54 84v14M62 84v14M70 84v14M78 84v14M86 84v14M94 84v14" stroke="#5c3a1e" stroke-width="1.4"/>
    <rect x="40" y="96" width="60" height="6" rx="3" fill="#a5784a"/>
    <rect x="56" y="108" width="28" height="38" rx="3" fill="#7d4a24"/>
    <rect x="56" y="108" width="28" height="38" rx="3" fill="none" stroke="#5b3316" stroke-width="2"/>
    <path d="M70 108v38" stroke="#5b3316" stroke-width="1.6"/>
    <circle cx="65" cy="127" r="2" fill="#f4d488"/>
    <circle cx="75" cy="127" r="2" fill="#f4d488"/>
    <path d="M52 30V18h6v12z" fill="#8d5c33"/>
    <rect x="88" y="112" width="10" height="10" rx="2" fill="#3fa796" opacity=".8"/>
    <path d="M93 112v-8c0-4 6-4 6 0" stroke="#2e7d6f" stroke-width="2.4" fill="none"/>
  </svg>`,

  bakery: `<svg viewBox="0 0 140 150" aria-hidden="true">
    <ellipse cx="70" cy="146" rx="46" ry="7" fill="#000" opacity=".3"/>
    <rect x="26" y="58" width="88" height="88" rx="4" fill="#d9b184"/>
    <rect x="26" y="58" width="28" height="88" fill="#c3986a" opacity=".5"/>
    <path d="M26 58h88l-6-10H32z" fill="#a5784a"/>
    <path d="M52 96a26 22 0 0 1 52 0z" fill="#b0553c"/>
    <path d="M52 96a26 22 0 0 1 52 0z" fill="none" stroke="#8c3f2c" stroke-width="2.4"/>
    <path d="M60 84c6-8 20-8 26 0" stroke="#d1785c" stroke-width="2.2" fill="none" opacity=".7"/>
    <rect x="58" y="96" width="40" height="50" fill="#241407"/>
    <path d="M58 116h40" stroke="#f3a52b" stroke-width="5"/>
    <path d="M58 126h40" stroke="#e8642b" stroke-width="4" opacity=".8"/>
    <circle cx="78" cy="106" r="3" fill="#f3a52b" opacity=".8"/>
    <rect x="96" y="30" width="12" height="30" rx="2" fill="#b58a5c"/>
    <rect x="94" y="26" width="16" height="6" rx="2" fill="#96703f"/>
    <circle cx="102" cy="22" r="5" fill="#efe6d6" opacity=".5"/>
    <circle cx="108" cy="14" r="4" fill="#efe6d6" opacity=".35"/>
    <circle cx="100" cy="10" r="3" fill="#efe6d6" opacity=".22"/>
    <ellipse cx="34" cy="132" rx="9" ry="12" fill="#c9a06a"/>
    <ellipse cx="34" cy="132" rx="9" ry="12" fill="none" stroke="#a07a45" stroke-width="2"/>
    <path d="M28 128h12M28 136h12" stroke="#a07a45" stroke-width="1.6"/>
    <path d="M112 128c8-2 14 2 12 10h-14z" fill="#f0cf95"/>
    <path d="M110 132h12" stroke="#c9a06a" stroke-width="1.6"/>
  </svg>`,

  mosque: `<svg viewBox="0 0 140 150" aria-hidden="true">
    <ellipse cx="70" cy="146" rx="48" ry="7" fill="#000" opacity=".3"/>
    <rect x="26" y="78" width="88" height="68" rx="3" fill="#e8d5b0"/>
    <rect x="26" y="78" width="88" height="68" rx="3" fill="none" stroke="#c3a97c" stroke-width="2"/>
    <path d="M44 78a26 20 0 0 1 52 0z" fill="#2f8f7f"/>
    <path d="M44 78a26 20 0 0 1 52 0z" fill="none" stroke="#1d6b5e" stroke-width="2.4"/>
    <path d="M70 50c2.6 3.4 2.6 6.6 0 8.6-2.6-2-2.6-5.2 0-8.6z" fill="#f4d488"/>
    <path d="M52 98a18 16 0 0 1 36 0v48H52z" fill="#1f6f68"/>
    <path d="M52 98a18 16 0 0 1 36 0v48H52z" fill="none" stroke="#12463f" stroke-width="2.2"/>
    <ellipse cx="70" cy="136" rx="20" ry="18" fill="#ffb347" opacity=".22"/>
    <path d="M58 122h24v24H58z" fill="#ffcf7a" opacity=".85"/>
    <rect x="98" y="44" width="16" height="102" rx="2" fill="#e0c99c"/>
    <rect x="98" y="44" width="16" height="102" rx="2" fill="none" stroke="#c3a97c" stroke-width="2"/>
    <path d="M96 44h20l-3-10h-14z" fill="#2f8f7f"/>
    <path d="M106 34v-8" stroke="#c9962f" stroke-width="2.4"/>
    <path d="M109 22a5 5 0 1 0 0 8 4 4 0 1 1 0-8z" fill="#f4d488"/>
    <rect x="104" y="64" width="4" height="10" rx="2" fill="#12463f" opacity=".7"/>
    <rect x="104" y="92" width="4" height="10" rx="2" fill="#12463f" opacity=".7"/>
    <path d="M34 78h8v68h-8z" fill="#dcc79c"/>
    <rect x="30" y="88" width="12" height="10" rx="2" fill="#2f8f7f" opacity=".8"/>
  </svg>`,

  cafe: `<svg viewBox="0 0 140 150" aria-hidden="true">
    <ellipse cx="70" cy="146" rx="48" ry="7" fill="#000" opacity=".3"/>
    <rect x="24" y="54" width="92" height="92" rx="4" fill="#d7b07f"/>
    <rect x="24" y="54" width="30" height="92" fill="#bf9563" opacity=".5"/>
    <rect x="22" y="46" width="96" height="10" rx="3" fill="#8d5c33"/>
    <path d="M18 70h104l-8 18H26z" fill="#3fa796"/>
    <path d="M30 70h14l-4 18H26zM58 70h14l-3 18H55zM86 70h14l-2 18H84zM110 70h10l-1 18h-9z" fill="#eaf3ef"/>
    <rect x="36" y="94" width="30" height="24" rx="3" fill="#241608" stroke="#8a5f2c" stroke-width="2"/>
    <rect x="40" y="100" width="22" height="12" rx="2" fill="#2f6b7a" opacity=".85"/>
    <rect x="76" y="94" width="30" height="20" rx="2" fill="#8d5c33"/>
    <path d="M76 100h30M76 106h30" stroke="#6b4223" stroke-width="1.6"/>
    <path d="M84 114v22M98 114v22" stroke="#5b3316" stroke-width="3"/>
    <ellipse cx="44" cy="134" rx="12" ry="5" fill="#8d5c33"/>
    <path d="M34 134l-2 8M54 134l2 8" stroke="#5b3316" stroke-width="2.4"/>
    <circle cx="44" cy="128" r="4.5" fill="#3fa796" opacity=".9"/>
    <path d="M52 126c6-6 12-6 16 0" stroke="#c9a06a" stroke-width="2" fill="none"/>
    <circle cx="70" cy="124" r="3" fill="#e8642b" opacity=".85"/>
    <path d="M96 132h14v12H96z" fill="#6b4223"/>
    <path d="M103 132v-8" stroke="#3fa796" stroke-width="2.4"/>
    <circle cx="103" cy="120" r="4" fill="#f4d488" opacity=".9"/>
  </svg>`,

  tower: `<svg viewBox="0 0 140 150" aria-hidden="true">
    <ellipse cx="70" cy="146" rx="40" ry="6.5" fill="#000" opacity=".3"/>
    <path d="M42 146l8-86h40l8 86z" fill="#d9b184"/>
    <path d="M42 146l8-86h14l-4 86z" fill="#c3986a" opacity=".55"/>
    <path d="M50 60h40l-4-14H54z" fill="#a5784a"/>
    <path d="M46 46h48l-6-10H52z" fill="#8d5c33"/>
    <rect x="52" y="24" width="36" height="12" rx="3" fill="#b98a55"/>
    <path d="M56 24v-8h28v8z" fill="#6b4223"/>
    <path d="M60 8h20l-4 8H64z" fill="#8d5c33"/>
    <g fill="#2f1d0e" opacity=".85">
      <rect x="56" y="72" width="10" height="8" rx="2"/><rect x="74" y="72" width="10" height="8" rx="2"/>
      <rect x="58" y="90" width="10" height="8" rx="2"/><rect x="76" y="90" width="10" height="8" rx="2"/>
      <rect x="60" y="108" width="10" height="8" rx="2"/><rect x="78" y="108" width="10" height="8" rx="2"/>
      <rect x="62" y="126" width="10" height="8" rx="2"/><rect x="80" y="126" width="10" height="8" rx="2"/>
    </g>
    <circle cx="61" cy="76" r="9" fill="#ffb347" opacity=".3"/>
    <path d="M46 60h48" stroke="#8d5c33" stroke-width="3"/>
    <g fill="#e9e3d5">
      <ellipse cx="36" cy="34" rx="4.6" ry="3.4"/><circle cx="39.4" cy="31.4" r="2.4"/>
      <ellipse cx="104" cy="48" rx="4.2" ry="3.1"/><circle cx="107" cy="45.6" r="2.2"/>
    </g>
    <g fill="#b9c0c9">
      <ellipse cx="102" cy="30" rx="4" ry="3"/><circle cx="105" cy="27.8" r="2.1"/>
      <ellipse cx="30" cy="58" rx="3.6" ry="2.7"/><circle cx="33" cy="56" r="1.9"/>
    </g>
    <path d="M40 36l-8-2M104 50l8-2" stroke="#8d5c33" stroke-width="1.6" opacity=".5"/>
  </svg>`
};

/* ------------------------- زينة الشارع (طبقة قدام) ------------------------- */

ART.details = {

  well: `<svg viewBox="0 0 120 110" aria-hidden="true">
    <ellipse cx="60" cy="100" rx="46" ry="9" fill="#000" opacity=".38"/>
    <path d="M18 94h84l-6-34H24z" fill="#6f6355"/>
    <path d="M18 94h84l-2-9H20z" fill="#8a7d6a"/>
    <ellipse cx="60" cy="60" rx="42" ry="12" fill="#8d8069"/>
    <ellipse cx="60" cy="60" rx="33" ry="8.4" fill="#141a24"/>
    <ellipse cx="60" cy="61" rx="27" ry="6" fill="#1d3550"/>
    <ellipse cx="60" cy="60" rx="19" ry="4" fill="#2b5878" opacity=".75"/>
    <path d="M24 58V30M96 58V30" stroke="#4a3a28" stroke-width="5" stroke-linecap="round"/>
    <path d="M20 30h80" stroke="#5a4630" stroke-width="6" stroke-linecap="round"/>
    <path d="M60 30v18" stroke="#c9a06a" stroke-width="2"/>
    <path d="M52 48h16l-2 12h-12z" fill="#7a5a34"/>
    <path d="M51 47h18" stroke="#9c7240" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="60" cy="88" r="26" fill="#ffb347" opacity=".08"/>
  </svg>`,
  tree: `<svg viewBox="0 0 140 210" aria-hidden="true">
    <ellipse cx="66" cy="200" rx="40" ry="8" fill="#000" opacity=".34"/>
    <path d="M64 200c-8-50-6-84 6-116" stroke="#46331f" stroke-width="12" fill="none" stroke-linecap="round"/>
    <path d="M64 200c-8-50-6-84 6-116" stroke="#6f5535" stroke-width="4" fill="none" stroke-linecap="round" opacity=".55"/>
    <g fill="#2c5639">
      <path d="M70 88C48 70 22 66 2 76c22-2 42 6 56 20z"/>
      <path d="M70 88C62 60 44 40 20 32c18 14 30 34 38 58z"/>
      <path d="M70 88c4-30 20-54 42-64-14 18-24 40-28 66z"/>
      <path d="M70 88c22-16 48-20 68-14-24 0-46 8-60 22z"/>
      <path d="M70 88C60 78 44 72 28 74c14 4 28 10 38 18z"/>
      <path d="M70 88c10-12 28-18 44-16-14 4-28 10-38 20z"/>
    </g>
    <g fill="#3f7a52" opacity=".85">
      <path d="M70 88C58 76 40 70 24 70c16 2 32 8 42 20z"/>
      <path d="M70 88c8-14 24-22 40-22-14 4-28 10-36 24z"/>
    </g>
    <circle cx="71" cy="93" r="6" fill="#7a5a34"/>
    <circle cx="64" cy="97" r="4.6" fill="#8a6238"/>
  </svg>`,
  stall: `<svg viewBox="0 0 140 120" aria-hidden="true">
    <ellipse cx="70" cy="112" rx="56" ry="7" fill="#000" opacity=".36"/>
    <path d="M14 62h112v44H14z" fill="#7a5230"/>
    <path d="M14 62h112v5H14z" fill="#93643a"/>
    <g fill="#c8813f"><circle cx="34" cy="74" r="6"/><circle cx="48" cy="74" r="6"/><circle cx="62" cy="74" r="6"/></g>
    <g fill="#d9a13f"><circle cx="36" cy="86" r="5.5"/><circle cx="50" cy="86" r="5.5"/><circle cx="64" cy="86" r="5.5"/><circle cx="78" cy="86" r="5.5"/></g>
    <g fill="#5f8f4a"><circle cx="96" cy="76" r="6"/><circle cx="108" cy="76" r="6"/><circle cx="102" cy="88" r="6"/></g>
    <path d="M10 56h120l-8 10H18z" fill="#c14b3f"/>
    <path d="M22 56h12l-3 10H19zM46 56h12l-2 10H44zM70 56h12l-2 10H68zM94 56h12l-2 10H92z" fill="#f4e7cf" opacity=".9"/>
    <path d="M13 56V38M127 56V38" stroke="#6b4a2a" stroke-width="3"/>
    <circle cx="70" cy="40" r="6" fill="#ffd98a"/>
    <circle cx="70" cy="40" r="16" fill="#ffb347" opacity=".16"/>
  </svg>`,
  minaret: `<svg viewBox="0 0 100 240" aria-hidden="true">
    <g fill="#16233a" opacity=".9">
      <path d="M30 240V110h40v130z"/>
      <path d="M24 110h52l-5-14H29z"/>
      <path d="M36 96V52h28v44z"/>
      <path d="M28 52h44l-5-12H33z"/>
      <path d="M40 40V20c0-9 10-16 10-16s10 7 10 16v20z"/>
      <circle cx="50" cy="6" r="5"/>
    </g>
    <path d="M50 0v8" stroke="#c9962f" stroke-width="2.4"/>
  </svg>`,
  donkey: `<svg viewBox="0 0 150 110" aria-hidden="true">
    <ellipse cx="78" cy="102" rx="58" ry="7" fill="#000" opacity=".36"/>
    <g fill="#4a3a2c">
      <ellipse cx="40" cy="70" rx="20" ry="12"/>
      <path d="M52 64l10-18 7 3-8 20z"/>
      <ellipse cx="70" cy="44" rx="9" ry="6" transform="rotate(-18 70 44)"/>
      <path d="M64 40l-2-10 4 2 2 8zM74 38l1-10 4 3-2 8z"/>
    </g>
    <path d="M26 80v18M36 82v16M50 82v16M58 80v18" stroke="#4a3a2c" stroke-width="4" stroke-linecap="round"/>
    <path d="M22 66c-6-2-8 4-6 8" stroke="#4a3a2c" stroke-width="3" fill="none"/>
    <g fill="#6b4a2a"><rect x="80" y="58" width="52" height="22" rx="3"/><path d="M80 58h52l-4-9H84z"/></g>
    <g fill="#8d6b3f"><circle cx="94" cy="64" r="7"/><circle cx="108" cy="66" r="6"/></g>
    <circle cx="122" cy="86" r="9" fill="#2b2118"/><circle cx="88" cy="86" r="9" fill="#2b2118"/>
    <path d="M76 60h6" stroke="#3a2c20" stroke-width="3"/>
  </svg>`,
  pots: `<svg viewBox="0 0 64 56" aria-hidden="true">
    <ellipse cx="32" cy="50" rx="26" ry="5" fill="#000" opacity=".32"/>
    <path d="M10 50c-4-12 0-22 6-26h8c6 4 10 14 6 26z" fill="#a8623a"/>
    <path d="M14 50c-3-9 0-17 4-20" stroke="#c07a4a" stroke-width="2" fill="none"/>
    <path d="M34 50c-3-10 0-18 5-21h7c5 3 8 11 5 21z" fill="#8f5230"/>
    <ellipse cx="44" cy="28" rx="6" ry="2.4" fill="#6d3d22"/>
    <ellipse cx="22" cy="23" rx="6" ry="2.4" fill="#7d4526"/>
  </svg>`,

  lampPost: `<svg viewBox="0 0 44 260" aria-hidden="true">
    <defs>
      <radialGradient id="lpG" cx=".5" cy=".5" r=".5">
        <stop offset="0" stop-color="#ffd98a" stop-opacity=".9"/>
        <stop offset=".55" stop-color="#ffab3d" stop-opacity=".35"/>
        <stop offset="1" stop-color="#ff8f2b" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <circle cx="30" cy="46" r="34" fill="url(#lpG)" opacity=".8"/>
    <path d="M14 258V64" stroke="#0b0910" stroke-width="6" stroke-linecap="round"/>
    <path d="M14 66c0-12 8-16 16-16" stroke="#0b0910" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M22 34h16l-2 6H24z" fill="#0b0910"/>
    <rect x="24" y="39" width="12" height="14" rx="2" fill="#ffcf7a"/>
    <rect x="24" y="39" width="12" height="14" rx="2" fill="none" stroke="#0b0910" stroke-width="1.6"/>
    <path d="M22 53h16l-2 4H24z" fill="#0b0910"/>
    <ellipse cx="14" cy="258" rx="9" ry="4" fill="#0b0910"/>
  </svg>`,

  laundry: `<svg viewBox="0 0 240 64" aria-hidden="true">
    <path d="M0 10C62 26 178 26 240 10" stroke="#241b24" stroke-width="1.6" fill="none"/>
    <path d="M44 17l15-2 4 19-5 4-5-2-5 4-6-4z" fill="#d7c3b0" opacity=".82"/>
    <path d="M92 19h26v28h-26z" fill="#cbb8a4" opacity=".7"/>
    <path d="M92 19h26v3H92z" fill="#e2d3c2" opacity=".6"/>
    <path d="M142 20h15v22h-15z" fill="#b98f7a" opacity=".78"/>
    <path d="M176 20h22l-2 21-6 2-6-2z" fill="#c7d2cc" opacity=".68"/>
    <path d="M60 15v6M104 17v4M149 18v4M186 18v4" stroke="#241b24" stroke-width="1.2"/>
  </svg>`,

  cart: `<svg viewBox="0 0 150 108" aria-hidden="true">
    <defs>
      <radialGradient id="ctG" cx=".5" cy=".5" r=".5">
        <stop offset="0" stop-color="#ffd98a" stop-opacity=".85"/>
        <stop offset="1" stop-color="#ffab3d" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <circle cx="96" cy="34" r="30" fill="url(#ctG)" opacity=".7"/>
    <ellipse cx="74" cy="102" rx="54" ry="6" fill="#000" opacity=".5"/>
    <rect x="22" y="58" width="106" height="30" rx="3" fill="#5d3a20"/>
    <rect x="22" y="58" width="106" height="6" rx="3" fill="#7a4d29"/>
    <path d="M30 88v12M120 88v12" stroke="#2a1a10" stroke-width="3"/>
    <circle cx="42" cy="96" r="9" fill="#1b120b" stroke="#0b0910" stroke-width="2.5"/>
    <circle cx="106" cy="96" r="9" fill="#1b120b" stroke="#0b0910" stroke-width="2.5"/>
    <path d="M18 58l12-20h92l12 20z" fill="#a8332c"/>
    <path d="M30 38h92l-4 8H34z" fill="#e8c37a" opacity=".85"/>
    <path d="M46 38l-6 20M74 38l-2 20M102 38l4 20" stroke="#e8c37a" stroke-width="2" opacity=".35"/>
    <path d="M74 38v-8" stroke="#2a1a10" stroke-width="1.6"/>
    <circle cx="74" cy="28" r="4" fill="#ffcf7a"/>
    <circle cx="74" cy="28" r="9" fill="url(#ctG)" opacity=".9"/>
    <ellipse cx="60" cy="64" rx="12" ry="5" fill="#8a5a2f" opacity=".8"/>
    <path d="M100 58v-6h12v6z" fill="#3f6f66"/>
  </svg>`,

  cat: `<svg viewBox="0 0 44 40" aria-hidden="true">
    <ellipse cx="22" cy="37" rx="15" ry="3" fill="#000" opacity=".45"/>
    <path d="M22 37c-7 0-10-3-10-8 0-6 5-8 5-13l-2-6 6 4h2l6-4-2 6c0 5 5 7 5 13 0 5-3 8-10 8z" fill="#0d0a10"/>
    <path d="M6 34c7-4 25-4 32 0" stroke="#0d0a10" stroke-width="3" fill="none" stroke-linecap="round"/>
    <circle cx="18" cy="18" r="1.7" fill="#ffd98a"/>
    <circle cx="26" cy="18" r="1.7" fill="#ffd98a"/>
  </svg>`,
  crates: `<svg viewBox="0 0 74 62" aria-hidden="true">
    <ellipse cx="37" cy="58" rx="31" ry="4" fill="#000" opacity=".5"/>
    <rect x="6" y="32" width="32" height="25" rx="2" fill="#7a4d29"/>
    <rect x="6" y="32" width="32" height="4" rx="2" fill="#96602f"/>
    <path d="M6 44h32" stroke="#5b3418" stroke-width="1.6"/>
    <rect x="40" y="36" width="26" height="21" rx="2" fill="#8a5a2f"/>
    <rect x="40" y="36" width="26" height="4" rx="2" fill="#a5713c"/>
    <rect x="26" y="10" width="30" height="22" rx="2" fill="#6d4325"/>
    <rect x="26" y="10" width="30" height="4" rx="2" fill="#8a5a2f"/>
    <path d="M26 22h30" stroke="#4d2c13" stroke-width="1.6"/>
  </svg>`,

  bulb: `<svg viewBox="0 0 60 64" aria-hidden="true">
    <defs>
      <radialGradient id="blG" cx=".5" cy=".5" r=".5">
        <stop offset="0" stop-color="#ffe9a8" stop-opacity=".95"/>
        <stop offset=".5" stop-color="#ffb347" stop-opacity=".4"/>
        <stop offset="1" stop-color="#ff9a2b" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <path d="M0 3h60" stroke="#1a1420" stroke-width="1.3"/>
    <path d="M30 3v12" stroke="#1a1420" stroke-width="1.3"/>
    <circle cx="30" cy="30" r="24" fill="url(#blG)"/>
    <path d="M26 13h8l1 4h-10z" fill="#241b24"/>
    <circle cx="30" cy="23" r="4.6" fill="#ffe9a8"/>
    <circle cx="30" cy="23" r="2.2" fill="#fff6d8"/>
  </svg>`
};

/* وين النور مولّع في كل مبنى (نسبة من مساحة الرسم) */
ART.windows = {
  koshk:  [[44, 68], [73, 72]],
  house:  [[31, 40], [61, 40]],
  bakery: [[55, 72], [72, 58]],
  mosque: [[50, 82], [76, 44]],
  cafe:   [[36, 66], [66, 64]],
  tower:  [[45, 54], [62, 68]]
};

/* ------------------------ مراحل البناء (٥ مراحل مختلفة) ------------------------ */
/* ١ أرض فاضية وردم · ٢ قاعدة وسقالة · ٣ حيطة وباب · ٤ سقف وشبابيك منوّرة
   ٥ المبنى الكامل (الرسمة الأصلية). كل مبنى ليه مقاساته وألوانه في plotSpec. */

ART.plotSpec = {
  koshk:  { x:30, y:60, w:80, h:86,  wall:'#dda862', shade:'#c68f4c', accent:'#1f6f68', trim:'#6b4223', roof:'awning', winW:15, door:{ x:53, y:104, w:34, h:42 } },
  house:  { x:32, y:36, w:76, h:110, wall:'#e2b985', shade:'#cb9f68', accent:'#b98a55', trim:'#7d4a24', roof:'flat',   door:{ x:56, y:108, w:28, h:38 } },
  bakery: { x:26, y:58, w:88, h:88,  wall:'#d9b184', shade:'#c3986a', accent:'#a5784a', trim:'#8c3f2c', roof:'gable',  door:{ x:58, y:96,  w:40, h:50 } },
  mosque: { x:26, y:78, w:88, h:68,  wall:'#e8d5b0', shade:'#c3a97c', accent:'#2f8f7f', trim:'#1d6b5e', roof:'dome',   winH:16, door:{ x:55, y:106, w:30, h:40 } },
  cafe:   { x:24, y:54, w:92, h:92,  wall:'#d7b07f', shade:'#bf9563', accent:'#3fa796', trim:'#8d5c33', roof:'awning', door:{ x:36, y:94,  w:30, h:50 } },
  tower:  { x:42, y:60, w:56, h:86,  wall:'#d9b184', shade:'#c3986a', accent:'#8d5c33', trim:'#6b4223', roof:'tower',  door:{ x:60, y:110, w:20, h:36 } }
};

(function () {
  var r1 = function (v) { return Math.round(v * 10) / 10; };

  function shadow(w) {
    return '<ellipse cx="70" cy="146" rx="' + r1(w * 0.56) + '" ry="7" fill="#000" opacity=".3"/>';
  }

  /* ١ — ردم ومخلفات بناء */
  function rubble(s) {
    var b = s.y + s.h, x = s.x, w = s.w;
    return shadow(s.w) +
      '<ellipse cx="70" cy="' + (b - 5) + '" rx="' + r1(w * 0.5) + '" ry="9" fill="#3a2b1e" opacity=".55"/>' +
      '<path d="M' + (x + 3) + ' ' + (b - 5) + 'q' + r1(w * 0.2) + ' -20 ' + r1(w * 0.4) + ' 0z" fill="#6b5334"/>' +
      '<path d="M' + (x + 3) + ' ' + (b - 5) + 'q' + r1(w * 0.2) + ' -20 ' + r1(w * 0.4) + ' 0" fill="none" stroke="#826844" stroke-width="1.4" opacity=".8"/>' +
      '<g fill="#8a7a66">' +
        '<rect x="' + (x + 8) + '" y="' + (b - 15) + '" width="18" height="11" rx="2"/>' +
        '<rect x="' + (x + 29) + '" y="' + (b - 9) + '" width="13" height="7" rx="2" fill="#9b8b74"/>' +
        '<rect x="' + (x + 24) + '" y="' + (b - 22) + '" width="11" height="8" rx="2" fill="#7a6a58" transform="rotate(-9 ' + (x + 29) + ' ' + (b - 18) + ')"/>' +
        '<rect x="' + (x + w - 36) + '" y="' + (b - 13) + '" width="19" height="10" rx="2"/>' +
        '<rect x="' + (x + w - 54) + '" y="' + (b - 7) + '" width="11" height="6" rx="2" fill="#6b5c4b"/>' +
        '<rect x="' + (x + w - 21) + '" y="' + (b - 20) + '" width="10" height="10" rx="2" fill="#7a6a58" transform="rotate(12 ' + (x + w - 16) + ' ' + (b - 15) + ')"/>' +
        '<rect x="' + r1(x + w * 0.44) + '" y="' + (b - 12) + '" width="12" height="7" rx="2" fill="#9b8b74"/>' +
      '</g>' +
      '<path d="M' + (x + 15) + ' ' + (b - 27) + 'l13 21" stroke="#b58a5c" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M' + (x + 2) + ' ' + (b - 12) + 'v-20M' + (x + w - 2) + ' ' + (b - 12) + 'v-18" stroke="#8a5f2c" stroke-width="2.4" stroke-linecap="round"/>' +
      '<path d="M' + (x + 2) + ' ' + (b - 31) + 'Q70 ' + (b - 18) + ' ' + (x + w - 2) + ' ' + (b - 29) + '" stroke="#c9a06a" stroke-width="1.6" fill="none" opacity=".65"/>' +
      '<path d="M' + r1(x + w * 0.66) + ' ' + (b - 17) + 'h12l-2 10h-8z" fill="#7f8a93"/>';
  }

  /* ٢ — قاعدة وسقالة */
  function foundation(s) {
    var b = s.y + s.h, poles = '', i, px;
    for (i = 0; i < 3; i++) {
      px = s.x - 3 + i * ((s.w + 6) / 2);
      poles += '<rect x="' + r1(px) + '" y="' + (s.y + 12) + '" width="3.5" height="' + (s.h - 12) + '" fill="#b58a5c"/>';
    }
    return shadow(s.w) +
      '<rect x="' + (s.x - 7) + '" y="' + (b - 15) + '" width="' + (s.w + 14) + '" height="15" rx="3" fill="#8d8579"/>' +
      '<rect x="' + (s.x - 7) + '" y="' + (b - 15) + '" width="' + (s.w + 14) + '" height="4" rx="2" fill="#a49a8b"/>' +
      poles +
      '<rect x="' + (s.x - 5) + '" y="' + (s.y + 28) + '" width="' + (s.w + 10) + '" height="4" rx="2" fill="#a5784a"/>' +
      '<rect x="' + (s.x - 5) + '" y="' + (s.y + 60) + '" width="' + (s.w + 10) + '" height="4" rx="2" fill="#a5784a"/>' +
      '<path d="M' + (s.x - 3) + ' ' + (s.y + 32) + 'l' + (s.w + 6) + ' ' + (s.h - 32) + '" stroke="#c9a06a" stroke-width="2" opacity=".5"/>' +
      '<g fill="#c07a5a"><rect x="' + (s.x + s.w - 4) + '" y="' + (b - 27) + '" width="14" height="6" rx="1.5"/>' +
      '<rect x="' + (s.x + s.w - 7) + '" y="' + (b - 21) + '" width="14" height="6" rx="1.5"/>' +
      '<rect x="' + (s.x + s.w - 10) + '" y="' + (b - 15) + '" width="12" height="6" rx="1.5"/></g>' +
      '<circle cx="' + (s.x + 8) + '" cy="' + (b - 20) + '" r="4.4" fill="#5f6a72"/>';
  }

  /* ٣ و٤ — حيطة وباب، وبعدين سقف وشبابيك منوّرة */
  function roof(s) {
    var x = s.x, y = s.y, w = s.w, mid = x + w / 2;
    if (s.roof === 'flat') {
      return '<rect x="' + (x - 4) + '" y="' + (y - 10) + '" width="' + (w + 8) + '" height="11" rx="2" fill="#b98a55"/>' +
             '<rect x="' + (x - 4) + '" y="' + (y - 10) + '" width="' + (w + 8) + '" height="3" rx="1.5" fill="#d0a26b"/>' +
             '<g fill="#c69a63">' +
               '<rect x="' + (x + 4) + '" y="' + (y - 16) + '" width="18" height="7" rx="1.5"/>' +
               '<rect x="' + (x + w - 22) + '" y="' + (y - 16) + '" width="18" height="7" rx="1.5"/>' +
             '</g>';
    }
    if (s.roof === 'gable') {
      return '<path d="M' + (x - 7) + ' ' + (y + 1) + 'L' + mid + ' ' + (y - 20) + 'L' + (x + w + 7) + ' ' + (y + 1) + 'Z" fill="#a5784a"/>' +
             '<path d="M' + (x - 7) + ' ' + (y + 1) + 'L' + mid + ' ' + (y - 20) + 'L' + (x + w + 7) + ' ' + (y + 1) + '" fill="none" stroke="#8d5c33" stroke-width="2"/>';
    }
    if (s.roof === 'awning') {
      return '<path d="M' + (x - 7) + ' ' + (y + 2) + 'h' + (w + 14) + 'l-7 16H' + (x - 1) + 'z" fill="' + s.accent + '"/>' +
             '<path d="M' + (x + 6) + ' ' + (y + 2) + 'h11l-4 16h-11zM' + (x + 34) + ' ' + (y + 2) + 'h11l-3 16h-11zM' + (x + 62) + ' ' + (y + 2) + 'h11l-2 16h-11z" fill="#f7ecd8" opacity=".85"/>';
    }
    if (s.roof === 'dome') {
      return '<path d="M' + (x + 4) + ' ' + (y + 2) + 'a' + r1(w / 2 - 4) + ' ' + r1(w / 2 - 6) + ' 0 0 1 ' + (w - 8) + ' 0z" fill="' + s.accent + '"/>' +
             '<path d="M' + (x + 4) + ' ' + (y + 2) + 'a' + r1(w / 2 - 4) + ' ' + r1(w / 2 - 6) + ' 0 0 1 ' + (w - 8) + ' 0" fill="none" stroke="#1d6b5e" stroke-width="2"/>' +
             '<path d="M' + mid + ' ' + (y - 22) + 'v6" stroke="#c9962f" stroke-width="2.2"/>' +
             '<rect x="' + (x + w - 14) + '" y="' + (y - 26) + '" width="12" height="28" rx="2" fill="#e0c99c"/>' +
             '<path d="M' + (x + w - 16) + ' ' + (y - 26) + 'h16l-2-8h-12z" fill="' + s.accent + '"/>';
    }
    /* tower */
    return '<path d="M' + (x - 4) + ' ' + (y + 1) + 'h' + (w + 8) + 'l-7-13H' + (x + 3) + 'z" fill="#8d5c33"/>' +
           '<rect x="' + (x + 6) + '" y="' + (y - 24) + '" width="' + (w - 12) + '" height="12" rx="3" fill="#b98a55"/>' +
           '<path d="M' + (x + 10) + ' ' + (y - 24) + 'v-7h' + (w - 20) + 'v7z" fill="#6b4223"/>';
  }

  function walls(s, lit) {
    var d = s.door, b = s.y + s.h;
    var ww = s.winW || 20, wh = s.winH || 22;
    var wy = Math.min(s.y + Math.max(7, (d.y - s.y) * 0.34), d.y - wh - 4);
    var wx1 = s.x + 8, wx2 = s.x + s.w - 8 - ww;
    var win = lit
      ? '<g><circle cx="' + (wx1 + ww / 2) + '" cy="' + (wy + wh / 2) + '" r="17" fill="#ffb347" opacity=".22"/>' +
        '<circle cx="' + (wx2 + ww / 2) + '" cy="' + (wy + wh / 2) + '" r="17" fill="#ffb347" opacity=".2"/>' +
        '<rect x="' + wx1 + '" y="' + wy + '" width="' + ww + '" height="' + wh + '" rx="2" fill="#ffcf7a" stroke="#7a4a12" stroke-width="1.6"/>' +
        '<rect x="' + wx2 + '" y="' + wy + '" width="' + ww + '" height="' + wh + '" rx="2" fill="#ffd88a" stroke="#7a4a12" stroke-width="1.6"/>' +
        '<path d="M' + (wx1 + ww / 2) + ' ' + wy + 'v' + wh + 'M' + wx1 + ' ' + (wy + wh / 2) + 'h' + ww + 'M' + (wx2 + ww / 2) + ' ' + wy + 'v' + wh + 'M' + wx2 + ' ' + (wy + wh / 2) + 'h' + ww + '" stroke="#8a5a2f" stroke-width="1.4"/></g>'
      : '<g fill="#241a14" stroke="#4a382a" stroke-width="1.6">' +
        '<rect x="' + wx1 + '" y="' + wy + '" width="' + ww + '" height="' + wh + '" rx="2"/>' +
        '<rect x="' + wx2 + '" y="' + wy + '" width="' + ww + '" height="' + wh + '" rx="2"/></g>' +
        '<path d="M' + wx1 + ' ' + (wy + wh / 2) + 'h' + ww + 'M' + wx2 + ' ' + (wy + wh / 2) + 'h' + ww + '" stroke="#4a382a" stroke-width="1.2"/>';

    return shadow(s.w) +
      '<rect x="' + s.x + '" y="' + s.y + '" width="' + s.w + '" height="' + s.h + '" rx="3" fill="' + s.wall + '"/>' +
      '<rect x="' + s.x + '" y="' + s.y + '" width="' + r1(s.w * 0.3) + '" height="' + s.h + '" fill="' + s.shade + '" opacity=".5"/>' +
      win +
      (lit ? '' : '<rect x="' + (d.x - 3) + '" y="' + (d.y - 6) + '" width="' + (d.w + 6) + '" height="6" rx="1.5" fill="' + s.shade + '"/>') +
      '<rect x="' + d.x + '" y="' + d.y + '" width="' + d.w + '" height="' + d.h + '" fill="' + (lit ? s.trim : '#2a1e17') + '" stroke="' + (lit ? 'none' : '#4a382a') + '" stroke-width="1.4"/>' +
      (lit ? '' : '<rect x="' + d.x + '" y="' + r1(d.y + d.h * 0.5) + '" width="' + d.w + '" height="' + r1(d.h * 0.5) + '" fill="#3d2b20" opacity=".9"/>' +
        '<rect x="' + (d.x + 1) + '" y="' + d.y + '" width="2" height="' + d.h + '" fill="#6b5334" opacity=".55"/>') +
      (lit ? '<circle cx="' + (d.x + d.w / 2) + '" cy="' + (d.y + d.h - 6) + '" r="16" fill="#ffb347" opacity=".18"/>' : '') +
      (lit ? '' : '<path d="M' + (s.x + 6) + ' ' + (s.y + s.h - 6) + 'h' + (s.w - 12) + '" stroke="#8a7a66" stroke-width="1.6" opacity=".5"/>') +
      (lit ? roof(s) : '<g fill="#9c7240">' +
        '<rect x="' + (s.x + 2) + '" y="' + (s.y - 6) + '" width="7" height="7" rx="1"/>' +
        '<rect x="' + r1(s.x + s.w * 0.32) + '" y="' + (s.y - 6) + '" width="7" height="7" rx="1"/>' +
        '<rect x="' + r1(s.x + s.w * 0.62) + '" y="' + (s.y - 6) + '" width="7" height="7" rx="1"/>' +
        '<rect x="' + (s.x + s.w - 9) + '" y="' + (s.y - 6) + '" width="7" height="7" rx="1"/></g>' +
        '<rect x="' + (s.x - 2) + '" y="' + (s.y - 2) + '" width="' + (s.w + 4) + '" height="4" rx="1" fill="#b58a5c"/>') +
      '<path d="M' + (s.x + s.w - 12) + ' ' + b + 'v-22M' + (s.x + s.w - 22) + ' ' + b + 'v-22M' + (s.x + s.w - 12) + ' ' + (b - 14) + 'h10M' + (s.x + s.w - 12) + ' ' + (b - 7) + 'h10" stroke="#a5784a" stroke-width="2"/>';
  }

  /* ٠ — الأرض فاضية قبل أي بناء */
  function emptyPlot(s) {
    var b = s.y + s.h, cx = 70;
    return shadow(s.w) +
      '<ellipse cx="' + cx + '" cy="' + (b - 6) + '" rx="' + r1(s.w * 0.5) + '" ry="11" fill="#4a3623" opacity=".55"/>' +
      '<ellipse cx="' + cx + '" cy="' + (b - 8) + '" rx="' + r1(s.w * 0.34) + '" ry="7" fill="#5a4229" opacity=".5"/>' +
      '<g fill="#6b5c4b">' +
        '<circle cx="' + (s.x + 12) + '" cy="' + (b - 7) + '" r="2.6"/>' +
        '<circle cx="' + (s.x + 22) + '" cy="' + (b - 4) + '" r="1.8" fill="#7d6d5a"/>' +
        '<circle cx="' + (s.x + s.w - 16) + '" cy="' + (b - 8) + '" r="2.2"/>' +
        '<circle cx="' + (s.x + s.w - 26) + '" cy="' + (b - 5) + '" r="1.6" fill="#8d7d69"/>' +
      '</g>' +
      '<path d="M' + (s.x + s.w * 0.5) + ' ' + (b - 4) + 'v-25" stroke="#8a5f2c" stroke-width="2.6" stroke-linecap="round"/>' +
      '<path d="M' + (s.x + s.w * 0.5) + ' ' + (b - 29) + 'h19v11h-19z" fill="#e8c07a"/>' +
      '<path d="M' + (s.x + s.w * 0.5 + 3) + ' ' + (b - 26) + 'h13" stroke="#a07a45" stroke-width="1.4"/>';
  }

  ART.stage = function (id, stage) {
    if (stage >= 5) return ART.buildings[id];
    var s = ART.plotSpec[id];
    if (!s) return ART.buildings[id];
    var body = stage <= 0 ? emptyPlot(s)
             : stage === 1 ? rubble(s)
             : stage === 2 ? foundation(s)
             : walls(s, stage >= 4);
    return '<svg viewBox="0 0 140 150" aria-hidden="true">' + body + '</svg>';
  };
})();
