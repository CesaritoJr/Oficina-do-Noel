/**
 * 24 PERSONAGENS E ITENS NATALINOS EM ESTILO 3D ILUSTRADO / PLUSH BRILHANTE
 * Inspirado no visual suave, brilhante e acolhedor das prateleiras natalinas.
 */

function wrapToySvg(innerContent) {
  return `<svg class="toy-art-svg" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="redGloss" cx="35%" cy="28%" r="70%">
        <stop offset="0%" stop-color="#ff6b6b"/>
        <stop offset="55%" stop-color="#dc2626"/>
        <stop offset="100%" stop-color="#7f1d1d"/>
      </radialGradient>
      <radialGradient id="goldGloss" cx="35%" cy="25%" r="72%">
        <stop offset="0%" stop-color="#fef08a"/>
        <stop offset="50%" stop-color="#eab308"/>
        <stop offset="100%" stop-color="#92400e"/>
      </radialGradient>
      <radialGradient id="greenGloss" cx="35%" cy="25%" r="72%">
        <stop offset="0%" stop-color="#4ade80"/>
        <stop offset="55%" stop-color="#15803d"/>
        <stop offset="100%" stop-color="#052e16"/>
      </radialGradient>
      <radialGradient id="snowGloss" cx="35%" cy="25%" r="72%">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="68%" stop-color="#e2e8f0"/>
        <stop offset="100%" stop-color="#94a3b8"/>
      </radialGradient>
      <radialGradient id="skinGloss" cx="38%" cy="30%" r="68%">
        <stop offset="0%" stop-color="#ffedd5"/>
        <stop offset="65%" stop-color="#fdba74"/>
        <stop offset="100%" stop-color="#c2410c"/>
      </radialGradient>
      <radialGradient id="brownGloss" cx="35%" cy="28%" r="72%">
        <stop offset="0%" stop-color="#d97706"/>
        <stop offset="60%" stop-color="#92400e"/>
        <stop offset="100%" stop-color="#451a03"/>
      </radialGradient>
      <radialGradient id="blueGloss" cx="35%" cy="28%" r="72%">
        <stop offset="0%" stop-color="#7dd3fc"/>
        <stop offset="55%" stop-color="#0284c7"/>
        <stop offset="100%" stop-color="#0c4a6e"/>
      </radialGradient>
      <radialGradient id="pinkGloss" cx="35%" cy="28%" r="72%">
        <stop offset="0%" stop-color="#fbcfe8"/>
        <stop offset="55%" stop-color="#ec4899"/>
        <stop offset="100%" stop-color="#831843"/>
      </radialGradient>
    </defs>
    ${innerContent}
  </svg>`;
}

const CHRISTMAS_TOYS = [
  {
    id: "santa",
    name: "Papai Noel",
    svg: wrapToySvg(`
      <circle cx="32" cy="36" r="16" fill="url(#skinGloss)"/>
      <path d="M15,27 Q32,6 50,24 L54,32 L47,32 L44,26 Z" fill="url(#redGloss)"/>
      <circle cx="53" cy="33" r="5" fill="url(#snowGloss)"/>
      <rect x="14" y="23" width="36" height="7.5" rx="3.75" fill="url(#snowGloss)"/>
      <path d="M15,37 Q15,56 32,57 Q49,56 49,37 Q41,43 32,42 Q23,43 15,37 Z" fill="url(#snowGloss)"/>
      <circle cx="25" cy="35" r="2.3" fill="#1e293b"/><circle cx="39" cy="35" r="2.3" fill="#1e293b"/>
      <circle cx="24.3" cy="34.2" r="0.8" fill="#fff"/><circle cx="38.3" cy="34.2" r="0.8" fill="#fff"/>
      <ellipse cx="32" cy="38.5" rx="3.2" ry="2.2" fill="#f43f5e"/>
    `)
  },
  {
    id: "reindeer",
    name: "Rena Rudolph",
    svg: wrapToySvg(`
      <path d="M22,22 L15,9 M18,15 L12,13 M20,13 L23,9" stroke="url(#brownGloss)" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M42,22 L49,9 M46,15 L52,13 M44,13 L41,9" stroke="url(#brownGloss)" stroke-width="3.2" stroke-linecap="round"/>
      <ellipse cx="13" cy="28" rx="6" ry="3.4" transform="rotate(-18 13 28)" fill="url(#brownGloss)"/>
      <ellipse cx="51" cy="28" rx="6" ry="3.4" transform="rotate(18 51 28)" fill="url(#brownGloss)"/>
      <circle cx="32" cy="37" r="17" fill="url(#brownGloss)"/>
      <ellipse cx="32" cy="43" rx="10.5" ry="7.5" fill="#fef3c7"/>
      <circle cx="25" cy="35" r="2.4" fill="#1e293b"/><circle cx="39" cy="35" r="2.4" fill="#1e293b"/>
      <circle cx="24.2" cy="34.2" r="0.9" fill="#fff"/><circle cx="38.2" cy="34.2" r="0.9" fill="#fff"/>
      <circle cx="32" cy="40.5" r="4.2" fill="url(#redGloss)"/>
      <circle cx="30.7" cy="39.2" r="1.3" fill="#ffffff"/>
    `)
  },
  {
    id: "snowman",
    name: "Boneco de Neve",
    svg: wrapToySvg(`
      <circle cx="32" cy="40" r="16.5" fill="url(#snowGloss)"/>
      <rect x="21" y="9" width="22" height="14" rx="2.5" fill="#1e293b"/>
      <rect x="21" y="19" width="22" height="3.8" fill="url(#redGloss)"/>
      <rect x="14" y="22" width="36" height="5" rx="2.5" fill="#334155"/>
      <circle cx="26" cy="34" r="2.2" fill="#0f172a"/><circle cx="38" cy="34" r="2.2" fill="#0f172a"/>
      <polygon points="32,37.5 42,40 32,42.5" fill="#f97316"/>
      <path d="M18,52 Q32,56 46,52" stroke="url(#redGloss)" stroke-width="5.5" stroke-linecap="round"/>
    `)
  },
  {
    id: "gingerbread",
    name: "Biscoito Gingerbread",
    svg: wrapToySvg(`
      <circle cx="32" cy="21" r="9.5" fill="url(#brownGloss)"/>
      <rect x="21" y="29" width="22" height="21" rx="8" fill="url(#brownGloss)"/>
      <rect x="12" y="32" width="40" height="7" rx="3.5" fill="url(#brownGloss)"/>
      <rect x="21" y="45" width="7.5" height="12" rx="3.5" fill="url(#brownGloss)"/>
      <rect x="35.5" y="45" width="7.5" height="12" rx="3.5" fill="url(#brownGloss)"/>
      <circle cx="29" cy="20" r="1.5" fill="#fff"/><circle cx="35" cy="20" r="1.5" fill="#fff"/>
      <path d="M29,24 Q32,26.5 35,24" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>
      <circle cx="32" cy="36" r="2.2" fill="#ef4444"/><circle cx="32" cy="43" r="2.2" fill="#22c55e"/>
    `)
  },
  {
    id: "gift",
    name: "Presente Dourado",
    svg: wrapToySvg(`
      <rect x="13" y="25" width="38" height="30" rx="4.5" fill="url(#redGloss)"/>
      <rect x="10" y="20" width="44" height="7.5" rx="2.5" fill="url(#redGloss)"/>
      <rect x="29" y="20" width="6" height="35" fill="url(#goldGloss)"/>
      <ellipse cx="25" cy="15" rx="7.5" ry="4.5" transform="rotate(-18 25 15)" fill="url(#goldGloss)"/>
      <ellipse cx="39" cy="15" rx="7.5" ry="4.5" transform="rotate(18 39 15)" fill="url(#goldGloss)"/>
      <circle cx="32" cy="18" r="3.5" fill="#f59e0b"/>
    `)
  },
  {
    id: "bell",
    name: "Sinos Natalinos",
    svg: wrapToySvg(`
      <path d="M13,25 L26,20 L20,31 Z" fill="url(#greenGloss)"/><path d="M51,25 L38,20 L44,31 Z" fill="url(#greenGloss)"/>
      <path d="M22,20 Q14,24 13,42 L33,42 Q32,24 22,20 Z" transform="rotate(-12 22 31)" fill="url(#goldGloss)"/>
      <path d="M42,20 Q34,24 33,42 L53,42 Q52,24 42,20 Z" transform="rotate(12 42 31)" fill="url(#goldGloss)"/>
      <circle cx="20" cy="45" r="3.2" fill="#b45309"/><circle cx="44" cy="45" r="3.2" fill="#b45309"/>
      <polygon points="32,20 22,14 22,26" fill="url(#redGloss)"/><polygon points="32,20 42,14 42,26" fill="url(#redGloss)"/>
      <circle cx="32" cy="20" r="3.2" fill="#fde047"/>
    `)
  },
  {
    id: "candy",
    name: "Bengala Doce",
    svg: wrapToySvg(`
      <path d="M23,25 A10,10 0 1,1 43,25 L43,53 A4,4 0 0,1 35,53 L35,25 A2,2 0 1,0 31,25 A4,4 0 0,1 23,25 Z" fill="url(#snowGloss)"/>
      <path d="M35,32 L43,28 M35,41 L43,37 M35,50 L43,46 M25,18 L31,22" stroke="url(#redGloss)" stroke-width="4.2"/>
      <polygon points="39,35 31,30 31,40" fill="url(#greenGloss)"/><polygon points="39,35 47,30 47,40" fill="url(#greenGloss)"/>
      <circle cx="39" cy="35" r="2.5" fill="#fde047"/>
    `)
  },
  {
    id: "tree",
    name: "Árvore de Natal",
    svg: wrapToySvg(`
      <rect x="27.5" y="49" width="9" height="8" rx="1.5" fill="url(#brownGloss)"/>
      <polygon points="32,14 12,50 52,50" fill="url(#greenGloss)"/>
      <polygon points="32,14 17,37 47,37" fill="#22c55e" opacity="0.55"/>
      <polygon points="32,4 34.5,10 41,10 36,14 38,20 32,16.5 26,20 28,14 23,10 29.5,10" fill="url(#goldGloss)"/>
      <circle cx="23" cy="43" r="2.6" fill="#ef4444"/><circle cx="41" cy="43" r="2.6" fill="#38bdf8"/><circle cx="32" cy="32" r="2.4" fill="#fde047"/>
    `)
  },
  {
    id: "penguin",
    name: "Pinguim Fofinho",
    svg: wrapToySvg(`
      <ellipse cx="32" cy="38" rx="16.5" ry="18" fill="#1e293b"/>
      <path d="M19,39 Q19,53 32,53 Q45,53 45,39 Q39,31 32,36 Q25,31 19,39 Z" fill="url(#snowGloss)"/>
      <polygon points="21,22 32,8 43,22" fill="url(#redGloss)"/>
      <rect x="19" y="20" width="26" height="4.5" rx="2.2" fill="url(#snowGloss)"/>
      <circle cx="25.5" cy="34" r="2.2" fill="#fff"/><circle cx="38.5" cy="34" r="2.2" fill="#fff"/>
      <polygon points="28,39 36,39 32,44.5" fill="url(#goldGloss)"/>
    `)
  },
  {
    id: "polar_bear",
    name: "Urso Polar",
    svg: wrapToySvg(`
      <circle cx="17" cy="21" r="6.5" fill="url(#snowGloss)"/><circle cx="47" cy="21" r="6.5" fill="url(#snowGloss)"/>
      <circle cx="17" cy="21" r="3" fill="#fda4af"/><circle cx="47" cy="21" r="3" fill="#fda4af"/>
      <circle cx="32" cy="37" r="17.5" fill="url(#snowGloss)"/>
      <ellipse cx="32" cy="43" rx="9" ry="6.5" fill="#e2e8f0"/>
      <circle cx="25" cy="35" r="2.3" fill="#0f172a"/><circle cx="39" cy="35" r="2.3" fill="#0f172a"/>
      <ellipse cx="32" cy="40.5" rx="3.5" ry="2.4" fill="#1e293b"/>
    `)
  },
  {
    id: "mrs_claus",
    name: "Mamãe Noel",
    svg: wrapToySvg(`
      <circle cx="14" cy="24" r="7" fill="url(#snowGloss)"/><circle cx="50" cy="24" r="7" fill="url(#snowGloss)"/>
      <circle cx="32" cy="36" r="16.5" fill="url(#skinGloss)"/>
      <path d="M15,33 Q17,17 32,17 Q47,17 49,33 Q42,25 35,30 Q32,24 28,30 Q21,25 15,33 Z" fill="url(#snowGloss)"/>
      <polygon points="32,16 23,11 23,21" fill="url(#redGloss)"/><polygon points="32,16 41,11 41,21" fill="url(#redGloss)"/>
      <circle cx="32" cy="16" r="3" fill="url(#goldGloss)"/>
      <circle cx="25" cy="36" r="2.2" fill="#1e293b"/><circle cx="39" cy="36" r="2.2" fill="#1e293b"/>
      <ellipse cx="19" cy="40" rx="2.8" ry="1.6" fill="#fb7185" opacity="0.65"/><ellipse cx="45" cy="40" rx="2.8" ry="1.6" fill="#fb7185" opacity="0.65"/>
    `)
  },
  {
    id: "elf",
    name: "Duende do Noel",
    svg: wrapToySvg(`
      <polygon points="15,35 7,31 14,41" fill="url(#skinGloss)"/><polygon points="49,35 57,31 50,41" fill="url(#skinGloss)"/>
      <circle cx="32" cy="37" r="16" fill="url(#skinGloss)"/>
      <polygon points="16,24 32,5 48,24" fill="url(#greenGloss)"/>
      <rect x="14" y="21" width="36" height="5" rx="2.5" fill="url(#redGloss)"/>
      <circle cx="32" cy="5" r="3.5" fill="url(#goldGloss)"/>
      <circle cx="25" cy="36" r="2.2" fill="#1e293b"/><circle cx="39" cy="36" r="2.2" fill="#1e293b"/>
    `)
  },
  {
    id: "sock",
    name: "Meia de Natal",
    svg: wrapToySvg(`
      <path d="M23,12 L41,12 L41,36 Q41,51 26,52 Q14,52 14,42 Q14,34 23,35 Z" fill="url(#redGloss)"/>
      <rect x="21" y="10" width="22" height="7" rx="3" fill="url(#snowGloss)"/>
      <path d="M15,37 Q22,36 25,44" stroke="url(#goldGloss)" stroke-width="4" fill="none" stroke-linecap="round"/>
    `)
  },
  {
    id: "wreath",
    name: "Guirlanda Festiva",
    svg: wrapToySvg(`
      <circle cx="32" cy="35" r="16" fill="none" stroke="url(#greenGloss)" stroke-width="8.5"/>
      <circle cx="21" cy="45" r="3" fill="url(#redGloss)"/><circle cx="43" cy="45" r="3" fill="url(#redGloss)"/><circle cx="32" cy="51" r="3" fill="url(#goldGloss)"/>
      <polygon points="32,18 22,12 22,24" fill="url(#redGloss)"/><polygon points="32,18 42,12 42,24" fill="url(#redGloss)"/>
      <circle cx="32" cy="18" r="3.2" fill="url(#goldGloss)"/>
    `)
  },
  {
    id: "ornament_red",
    name: "Bola Vermelha",
    svg: wrapToySvg(`
      <rect x="28" y="10" width="8" height="6" rx="1.5" fill="url(#goldGloss)"/>
      <circle cx="32" cy="35" r="18" fill="url(#redGloss)"/>
      <path d="M16,32 Q32,26 48,32" stroke="url(#goldGloss)" stroke-width="3" fill="none"/>
      <ellipse cx="24" cy="26" rx="4" ry="2.2" transform="rotate(-25 24 26)" fill="#ffffff" opacity="0.5"/>
    `)
  },
  {
    id: "ornament_blue",
    name: "Bola Celeste",
    svg: wrapToySvg(`
      <rect x="28" y="10" width="8" height="6" rx="1.5" fill="url(#goldGloss)"/>
      <circle cx="32" cy="35" r="18" fill="url(#blueGloss)"/>
      <path d="M16,38 Q32,44 48,38" stroke="url(#snowGloss)" stroke-width="3" fill="none"/>
      <ellipse cx="24" cy="26" rx="4" ry="2.2" transform="rotate(-25 24 26)" fill="#ffffff" opacity="0.55"/>
    `)
  },
  {
    id: "star",
    name: "Estrela da Guia",
    svg: wrapToySvg(`
      <polygon points="32,7 39.5,23 57,25.5 44.5,37.5 47.5,55 32,46.8 16.5,55 19.5,37.5 7,25.5 24.5,23" fill="url(#goldGloss)"/>
      <circle cx="27" cy="31" r="2" fill="#451a03"/><circle cx="37" cy="31" r="2" fill="#451a03"/>
    `)
  },
  {
    id: "nutcracker",
    name: "Quebra-Nozes",
    svg: wrapToySvg(`
      <circle cx="32" cy="38" r="15.5" fill="url(#skinGloss)"/>
      <rect x="19" y="8" width="26" height="15" rx="2.5" fill="url(#blueGloss)"/>
      <rect x="16" y="21" width="32" height="4.5" rx="2" fill="url(#goldGloss)"/>
      <circle cx="26" cy="35" r="2.2" fill="#0f172a"/><circle cx="38" cy="35" r="2.2" fill="#0f172a"/>
      <path d="M23,44 Q27.5,40 32,44 Q36.5,40 41,44" stroke="#334155" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    `)
  },
  {
    id: "angel",
    name: "Anjinha Natalina",
    svg: wrapToySvg(`
      <path d="M15,40 Q4,30 8,45 Q11,50 17,46 Z" fill="url(#snowGloss)"/>
      <path d="M49,40 Q60,30 56,45 Q53,50 47,46 Z" fill="url(#snowGloss)"/>
      <ellipse cx="32" cy="11" rx="11" ry="3" fill="none" stroke="url(#goldGloss)" stroke-width="2.8"/>
      <circle cx="32" cy="37" r="16" fill="url(#skinGloss)"/>
      <path d="M15,36 Q16,19 32,19 Q48,19 49,36 Q43,26 36,31 Q32,24 28,31 Q21,26 15,36 Z" fill="url(#pinkGloss)"/>
      <circle cx="25" cy="36" r="2.2" fill="#1e293b"/><circle cx="39" cy="36" r="2.2" fill="#1e293b"/>
    `)
  },
  {
    id: "neko",
    name: "Gatinho de Noel",
    svg: wrapToySvg(`
      <polygon points="15,29 13,13 26,22" fill="url(#snowGloss)"/>
      <polygon points="49,29 51,13 38,22" fill="url(#snowGloss)"/>
      <polygon points="17,26 16,17 23,22" fill="#fda4af"/><polygon points="47,26 48,17 41,22" fill="#fda4af"/>
      <circle cx="32" cy="38" r="16.5" fill="url(#snowGloss)"/>
      <circle cx="25" cy="36" r="2.3" fill="#1e293b"/><circle cx="39" cy="36" r="2.3" fill="#1e293b"/>
      <circle cx="32" cy="54" r="4" fill="url(#goldGloss)"/>
    `)
  },
  {
    id: "sleigh",
    name: "Trenó Mágico",
    svg: wrapToySvg(`
      <path d="M10,36 Q10,48 24,48 L48,48 Q56,48 56,34 L48,34 L44,41 L18,41 L14,32 Z" fill="url(#redGloss)"/>
      <path d="M12,51 L54,51" stroke="url(#goldGloss)" stroke-width="3" stroke-linecap="round"/>
      <rect x="23" y="24" width="11" height="11" rx="2" fill="url(#goldGloss)"/>
      <rect x="36" y="26" width="9" height="9" rx="2" fill="url(#greenGloss)"/>
    `)
  },
  {
    id: "candle",
    name: "Vela Aromática",
    svg: wrapToySvg(`
      <path d="M32,7 Q37,15 32,21 Q27,15 32,7 Z" fill="#fde047"/>
      <rect x="22" y="23" width="20" height="30" rx="4" fill="url(#redGloss)"/>
      <path d="M22,27 Q27,32 32,27 Q37,32 42,27" stroke="url(#snowGloss)" stroke-width="3" fill="none"/>
      <ellipse cx="32" cy="54" rx="13" ry="3" fill="url(#goldGloss)"/>
    `)
  },
  {
    id: "cupcake",
    name: "Cupcake Natalino",
    svg: wrapToySvg(`
      <polygon points="18,36 46,36 42,54 22,54" fill="url(#brownGloss)"/>
      <path d="M15,36 Q15,21 32,21 Q49,21 49,36 Q41,31 32,36 Q23,31 15,36 Z" fill="url(#greenGloss)"/>
      <circle cx="32" cy="18" r="4.5" fill="url(#redGloss)"/>
    `)
  },
  {
    id: "snowflake_toy",
    name: "Cristal de Neve",
    svg: wrapToySvg(`
      <circle cx="32" cy="32" r="18" fill="url(#blueGloss)" opacity="0.35"/>
      <path d="M32,10 L32,54 M13,21 L51,43 M51,21 L13,43" stroke="url(#snowGloss)" stroke-width="4" stroke-linecap="round"/>
      <circle cx="32" cy="32" r="5" fill="url(#goldGloss)"/>
    `)
  }
];
