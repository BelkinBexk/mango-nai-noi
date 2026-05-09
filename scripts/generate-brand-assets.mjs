import { mkdir } from 'node:fs/promises'
import { join } from 'node:path'
import sharp from 'sharp'

const outDir = join(process.cwd(), 'src/assets/brand')

const svg = (width, height, body) => `
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    <filter id="softShadow" x="-40%" y="-40%" width="180%" height="180%">
      <feDropShadow dx="0" dy="18" stdDeviation="18" flood-color="#b86b13" flood-opacity="0.18"/>
    </filter>
    <linearGradient id="mangoGold" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stop-color="#ffe16b"/>
      <stop offset="0.52" stop-color="#ffc02d"/>
      <stop offset="1" stop-color="#f47b22"/>
    </linearGradient>
    <linearGradient id="packYellow" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stop-color="#fff36a"/>
      <stop offset="0.45" stop-color="#ffd633"/>
      <stop offset="1" stop-color="#fb8a20"/>
    </linearGradient>
    <linearGradient id="leafGreen" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stop-color="#72bb49"/>
      <stop offset="1" stop-color="#167442"/>
    </linearGradient>
    <linearGradient id="clearBag" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0.82"/>
      <stop offset="0.5" stop-color="#fff5db" stop-opacity="0.34"/>
      <stop offset="1" stop-color="#d7f2ff" stop-opacity="0.62"/>
    </linearGradient>
  </defs>
  ${body}
</svg>`

const mangoSlice = (x, y, w, h, rotate = 0, opacity = 1) => `
  <g transform="translate(${x} ${y}) rotate(${rotate})" opacity="${opacity}">
    <path d="M${-w / 2},${h * 0.05} C${-w * 0.42},${-h * 0.62} ${w * 0.32},${-h * 0.68} ${w / 2},${-h * 0.08} C${w * 0.36},${h * 0.56} ${-w * 0.18},${h * 0.7} ${-w / 2},${h * 0.05}Z" fill="url(#mangoGold)"/>
    <path d="M${-w * 0.18},${-h * 0.3} C${w * 0.1},${-h * 0.42} ${w * 0.28},${-h * 0.18} ${w * 0.2},${h * 0.2}" fill="none" stroke="#fff4a5" stroke-width="${Math.max(2, w * 0.03)}" opacity="0.45"/>
    <path d="M${-w * 0.38},${h * 0.05} C${-w * 0.08},${h * 0.36} ${w * 0.18},${h * 0.24} ${w * 0.38},${h * 0.06}" fill="none" stroke="#b64f14" stroke-width="${Math.max(2, w * 0.025)}" opacity="0.18"/>
  </g>`

const leaf = (x, y, w, h, rotate = 0) => `
  <g transform="translate(${x} ${y}) rotate(${rotate})">
    <path d="M${-w / 2},0 C${-w * 0.15},${-h * 0.52} ${w * 0.34},${-h * 0.5} ${w / 2},0 C${w * 0.22},${h * 0.42} ${-w * 0.24},${h * 0.38} ${-w / 2},0Z" fill="url(#leafGreen)"/>
    <path d="M${-w * 0.34},0 C${-w * 0.05},${-h * 0.1} ${w * 0.24},${-h * 0.08} ${w * 0.42},0" fill="none" stroke="#d6f5b5" stroke-width="${Math.max(2, w * 0.025)}" opacity="0.62"/>
  </g>`

const logo = svg(900, 460, `
  <g filter="url(#softShadow)">
    <path d="M174 105 C358 8 629 12 765 134 C868 228 829 367 694 407" fill="none" stroke="#f8a51f" stroke-width="18" stroke-linecap="round" opacity="0.92"/>
    <path d="M144 305 C74 246 73 156 153 117 C205 92 270 104 322 156" fill="none" stroke="#ffc21f" stroke-width="24" stroke-linecap="round"/>
    <path d="M239 243 C204 205 215 148 269 125 C310 167 317 226 270 269 C260 262 249 253 239 243Z" fill="url(#mangoGold)"/>
    ${leaf(205, 138, 72, 32, -35)}
    ${leaf(279, 109, 78, 34, -60)}
    ${leaf(631, 132, 70, 32, -20)}
    <text x="354" y="204" font-family="Avenir Next, Arial, sans-serif" font-size="80" font-weight="500" fill="#4b9857">TIME</text>
    <text x="356" y="301" font-family="Avenir Next, Arial, sans-serif" font-size="118" font-weight="600" fill="#45464c">FR</text>
    <text x="515" y="301" font-family="Avenir Next, Arial, sans-serif" font-size="118" font-weight="600" fill="#f59e22">U</text>
    <text x="603" y="301" font-family="Avenir Next, Arial, sans-serif" font-size="118" font-weight="600" fill="#45464c">ITS</text>
    <text x="332" y="374" font-family="Noto Sans Thai, Tahoma, sans-serif" font-size="42" font-weight="700" fill="#4b9857">มะม่วงอบแห้งนายน้อย</text>
  </g>`)

const pack250 = svg(760, 960, `
  <g filter="url(#softShadow)">
    <path d="M171 119 C174 82 207 61 249 61 H512 C552 61 585 82 589 119 L622 790 C626 848 579 895 520 895 H239 C181 895 134 848 138 790Z" fill="url(#packYellow)"/>
    <path d="M181 124 H579 L590 184 H170Z" fill="#ffbd2e" opacity="0.55"/>
    <path d="M504 69 H579 V218 L541 190 L504 218Z" fill="#3d3d3d"/>
    <text x="526" y="116" font-family="Georgia, serif" font-size="28" font-weight="700" fill="#f5d36d" text-anchor="middle">PREMIUM</text>
    <path d="M188 455 C251 333 505 315 572 459 C536 591 229 594 188 455Z" fill="#fff8d8" opacity="0.82"/>
    ${leaf(383, 584, 230, 74, -15)}
    ${mangoSlice(314, 665, 226, 128, 10)}
    ${mangoSlice(451, 682, 210, 118, -12)}
    ${mangoSlice(394, 742, 246, 104, -3)}
    <text x="380" y="341" font-family="Noto Sans Thai, Tahoma, sans-serif" font-size="40" font-weight="700" fill="#448b3e" text-anchor="middle">มะม่วงอบแห้งนายน้อย</text>
    <text x="380" y="424" font-family="Trebuchet MS, Arial, sans-serif" font-size="91" font-weight="900" fill="#428b34" text-anchor="middle" stroke="#fff6d4" stroke-width="8" paint-order="stroke">Soft dried</text>
    <text x="380" y="526" font-family="Trebuchet MS, Arial, sans-serif" font-size="118" font-weight="900" fill="#ef761f" text-anchor="middle" stroke="#fff6d4" stroke-width="8" paint-order="stroke">Mango</text>
    <text x="380" y="820" font-family="Noto Sans Thai, Tahoma, sans-serif" font-size="31" font-weight="700" fill="#356f33" text-anchor="middle">Low Sugar • 250g</text>
    <path d="M194 114 C292 153 391 157 572 120" fill="none" stroke="#fff9cf" stroke-width="9" opacity="0.44"/>
    <path d="M205 114 C253 150 300 178 359 199" fill="none" stroke="#f8a51f" stroke-width="8" opacity="0.32"/>
  </g>`)

const pack1kg = svg(880, 920, `
  <g filter="url(#softShadow)">
    <path d="M192 132 C197 84 238 62 291 62 H589 C642 62 683 84 688 132 L728 781 C733 838 688 880 624 880 H255 C191 880 146 838 152 781Z" fill="url(#clearBag)" stroke="#ffffff" stroke-width="10"/>
    <path d="M188 126 H692 L704 199 H176Z" fill="#a37554" opacity="0.48"/>
    <path d="M185 202 H696" stroke="#ffffff" stroke-width="10" opacity="0.68"/>
    <path d="M183 141 C305 176 479 186 693 140" fill="none" stroke="#6f5036" stroke-width="18" opacity="0.22"/>
    ${mangoSlice(304, 324, 190, 86, -21, 0.95)}
    ${mangoSlice(456, 310, 216, 94, 12, 0.95)}
    ${mangoSlice(574, 384, 180, 80, -8, 0.95)}
    ${mangoSlice(346, 457, 218, 94, 15, 0.95)}
    ${mangoSlice(513, 515, 244, 104, -16, 0.95)}
    ${mangoSlice(307, 606, 214, 94, -4, 0.95)}
    ${mangoSlice(539, 660, 230, 98, 16, 0.95)}
    ${mangoSlice(424, 735, 258, 108, -11, 0.95)}
    <text x="440" y="270" font-family="Noto Sans Thai, Tahoma, sans-serif" font-size="54" font-weight="800" fill="#255f39" text-anchor="middle" stroke="#fff8df" stroke-width="7" paint-order="stroke">ขนาด 1 โล</text>
    <text x="440" y="835" font-family="Trebuchet MS, Arial, sans-serif" font-size="38" font-weight="900" fill="#df7b17" text-anchor="middle">Wholesale Bag</text>
  </g>`)

const slices = svg(820, 520, `
  <g filter="url(#softShadow)">
    ${mangoSlice(186, 274, 292, 126, -12)}
    ${mangoSlice(368, 240, 342, 148, 9)}
    ${mangoSlice(546, 288, 302, 132, -8)}
    ${mangoSlice(438, 354, 386, 118, 1)}
    ${mangoSlice(253, 372, 260, 102, 18)}
    ${leaf(621, 160, 170, 64, -18)}
  </g>`)

const bowl = svg(820, 720, `
  <g filter="url(#softShadow)">
    ${mangoSlice(286, 269, 170, 258, -9)}
    ${mangoSlice(399, 232, 194, 300, 2)}
    ${mangoSlice(514, 284, 170, 254, 13)}
    <path d="M199 388 C244 508 576 507 624 388 C600 623 240 627 199 388Z" fill="#b86b2b"/>
    <path d="M198 388 C228 328 597 326 625 388 C592 470 237 470 198 388Z" fill="#87501f"/>
    <path d="M252 404 C310 444 505 444 570 404" fill="none" stroke="#d8974d" stroke-width="18" opacity="0.42"/>
    ${mangoSlice(208, 525, 260, 90, -9)}
    ${mangoSlice(608, 535, 236, 82, 13)}
  </g>`)

const cluster = svg(760, 620, `
  <g filter="url(#softShadow)">
    ${leaf(269, 359, 278, 92, 16)}
    ${leaf(503, 344, 268, 90, -18)}
    ${mangoSlice(280, 275, 280, 144, -15)}
    ${mangoSlice(478, 276, 320, 150, 13)}
    ${mangoSlice(378, 395, 388, 128, -3)}
    ${mangoSlice(221, 445, 238, 92, 21)}
    ${mangoSlice(556, 441, 254, 96, -19)}
  </g>`)

const miniGift = svg(700, 760, `
  <g filter="url(#softShadow)">
    <path d="M210 128 H492 C528 128 558 158 558 194 V612 C558 648 528 678 492 678 H210 C174 678 144 648 144 612 V194 C144 158 174 128 210 128Z" fill="#fff5d8"/>
    <path d="M144 451 H558 V612 C558 648 528 678 492 678 H210 C174 678 144 648 144 612Z" fill="#ffd33c"/>
    <path d="M144 209 H558" stroke="#ffb22e" stroke-width="28" opacity="0.5"/>
    ${mangoSlice(351, 398, 286, 152, -2)}
    ${leaf(353, 283, 220, 70, -12)}
    <text x="351" y="252" font-family="Trebuchet MS, Arial, sans-serif" font-size="58" font-weight="900" fill="#4b9857" text-anchor="middle">Soft dried</text>
    <text x="351" y="565" font-family="Trebuchet MS, Arial, sans-serif" font-size="78" font-weight="900" fill="#ef761f" text-anchor="middle">Mango</text>
  </g>`)

const assets = [
  ['time-fruits-logo.png', logo],
  ['pack-250g-front.png', pack250],
  ['pack-1kg-bag.png', pack1kg],
  ['dried-mango-slices.png', slices],
  ['dried-mango-bowl.png', bowl],
  ['dried-mango-cluster.png', cluster],
  ['gift-pack.png', miniGift],
]

await mkdir(outDir, { recursive: true })

await Promise.all(
  assets.map(([name, contents]) =>
    sharp(Buffer.from(contents))
      .png()
      .toFile(join(outDir, name)),
  ),
)

console.log(`Generated ${assets.length} transparent PNG assets in ${outDir}`)
