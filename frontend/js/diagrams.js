// Sơ đồ vector SVG trực quan cho từng bài học (rõ nét cả Light & Dark mode)
window.Diagrams = {
  render(key) {
    const map = {
      "alkane-structures": {
        caption: "Công thức cấu tạo liên kết đơn của Methane (CH₄), Ethane (C₂H₆) và Propane (C₃H₈)",
        svg: `<svg viewBox="0 0 640 165" width="620" height="160" xmlns="http://www.w3.org/2000/svg">
          <style>
            .lbl { font: 700 13px Inter, sans-serif; fill: currentColor; }
            .sub { font: 600 12px Inter, sans-serif; fill: #0d9488; }
            .bnd { stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; }
            .box { fill: rgba(13,148,136,0.08); stroke: rgba(13,148,136,0.35); stroke-width: 1.4; }
          </style>
          <!-- Methane -->
          <rect x="12" y="10" width="160" height="145" rx="14" class="box"/>
          <text x="92" y="34" text-anchor="middle" class="lbl">H</text>
          <line x1="92" y1="40" x2="92" y2="62" class="bnd"/>
          <text x="92" y="79" text-anchor="middle" class="lbl">C</text>
          <line x1="56" y1="74" x2="80" y2="74" class="bnd"/>
          <text x="45" y="79" text-anchor="middle" class="lbl">H</text>
          <line x1="104" y1="74" x2="128" y2="74" class="bnd"/>
          <text x="139" y="79" text-anchor="middle" class="lbl">H</text>
          <line x1="92" y1="86" x2="92" y2="108" class="bnd"/>
          <text x="92" y="123" text-anchor="middle" class="lbl">H</text>
          <text x="92" y="144" text-anchor="middle" class="sub">Methane (CH₄)</text>

          <!-- Ethane -->
          <rect x="192" y="10" width="196" height="145" rx="14" class="box"/>
          <text x="260" y="34" text-anchor="middle" class="lbl">H</text><text x="320" y="34" text-anchor="middle" class="lbl">H</text>
          <line x1="260" y1="40" x2="260" y2="62" class="bnd"/><line x1="320" y1="40" x2="320" y2="62" class="bnd"/>
          <text x="260" y="79" text-anchor="middle" class="lbl">C</text><line x1="272" y1="74" x2="308" y2="74" class="bnd"/><text x="320" y="79" text-anchor="middle" class="lbl">C</text>
          <line x1="226" y1="74" x2="248" y2="74" class="bnd"/><text x="215" y="79" text-anchor="middle" class="lbl">H</text>
          <line x1="332" y1="74" x2="354" y2="74" class="bnd"/><text x="365" y="79" text-anchor="middle" class="lbl">H</text>
          <line x1="260" y1="86" x2="260" y2="108" class="bnd"/><line x1="320" y1="86" x2="320" y2="108" class="bnd"/>
          <text x="260" y="123" text-anchor="middle" class="lbl">H</text><text x="320" y="123" text-anchor="middle" class="lbl">H</text>
          <text x="290" y="144" text-anchor="middle" class="sub">Ethane (C₂H₆)</text>

          <!-- Propane -->
          <rect x="408" y="10" width="220" height="145" rx="14" class="box"/>
          <text x="470" y="34" text-anchor="middle" class="lbl">H</text><text x="518" y="34" text-anchor="middle" class="lbl">H</text><text x="566" y="34" text-anchor="middle" class="lbl">H</text>
          <line x1="470" y1="40" x2="470" y2="62" class="bnd"/><line x1="518" y1="40" x2="518" y2="62" class="bnd"/><line x1="566" y1="40" x2="566" y2="62" class="bnd"/>
          <text x="470" y="79" text-anchor="middle" class="lbl">C</text><line x1="481" y1="74" x2="507" y2="74" class="bnd"/>
          <text x="518" y="79" text-anchor="middle" class="lbl">C</text><line x1="529" y1="74" x2="555" y2="74" class="bnd"/><text x="566" y="79" text-anchor="middle" class="lbl">C</text>
          <line x1="438" y1="74" x2="459" y2="74" class="bnd"/><text x="427" y="79" text-anchor="middle" class="lbl">H</text>
          <line x1="577" y1="74" x2="598" y2="74" class="bnd"/><text x="609" y="79" text-anchor="middle" class="lbl">H</text>
          <line x1="470" y1="86" x2="470" y2="108" class="bnd"/><line x1="518" y1="86" x2="518" y2="108" class="bnd"/><line x1="566" y1="86" x2="566" y2="108" class="bnd"/>
          <text x="470" y="123" text-anchor="middle" class="lbl">H</text><text x="518" y="123" text-anchor="middle" class="lbl">H</text><text x="566" y="123" text-anchor="middle" class="lbl">H</text>
          <text x="518" y="144" text-anchor="middle" class="sub">Propane (C₃H₈)</text>
        </svg>`
      },
      "ethylene-structure": {
        caption: "Cấu tạo nối đôi C=C của Ethylene và phản ứng cộng với nước Bromine (làm mất màu da cam)",
        svg: `<svg viewBox="0 0 640 155" width="620" height="150" xmlns="http://www.w3.org/2000/svg">
          <style>
            .lbl { font: 700 14px Inter, sans-serif; fill: currentColor; }
            .sub { font: 600 12px Inter, sans-serif; fill: #0d9488; }
            .br { font: 700 14px Inter, sans-serif; fill: #c2410c; }
            .bnd { stroke: currentColor; stroke-width: 2.2; }
            .dbl { stroke: #dc2626; stroke-width: 2.6; }
          </style>
          <rect x="14" y="12" width="185" height="130" rx="14" fill="rgba(220,38,38,0.06)" stroke="rgba(220,38,38,0.32)" stroke-width="1.4"/>
          <text x="44" y="42" class="lbl">H</text><line x1="57" y1="45" x2="73" y2="62" class="bnd"/>
          <text x="44" y="108" class="lbl">H</text><line x1="57" y1="95" x2="73" y2="79" class="bnd"/>
          <text x="77" y="77" class="lbl">C</text>
          <line x1="92" y1="68" x2="122" y2="68" class="dbl"/>
          <line x1="92" y1="75" x2="122" y2="75" class="dbl"/>
          <text x="126" y="77" class="lbl">C</text>
          <line x1="140" y1="62" x2="156" y2="45" class="bnd"/><text x="160" y="42" class="lbl">H</text>
          <line x1="140" y1="79" x2="156" y2="95" class="bnd"/><text x="160" y="108" class="lbl">H</text>
          <text x="106" y="128" text-anchor="middle" fill="#dc2626" font-size="11.5" font-weight="700">1 liên kết đôi C=C</text>

          <text x="234" y="78" text-anchor="middle" class="lbl">+ Br–Br</text>
          <text x="234" y="96" text-anchor="middle" fill="#c2410c" font-size="11">(màu da cam)</text>
          <line x1="274" y1="74" x2="320" y2="74" stroke="#0d9488" stroke-width="2.5"/>
          <polygon points="320,74 310,68 310,80" fill="#0d9488"/>

          <rect x="336" y="12" width="286" height="130" rx="14" fill="rgba(13,148,136,0.07)" stroke="rgba(13,148,136,0.35)" stroke-width="1.4"/>
          <text x="435" y="40" text-anchor="middle" class="lbl">H</text><text x="515" y="40" text-anchor="middle" class="lbl">H</text>
          <line x1="435" y1="46" x2="435" y2="62" class="bnd"/><line x1="515" y1="46" x2="515" y2="62" class="bnd"/>
          <text x="380" y="78" class="br">Br</text><line x1="400" y1="73" x2="424" y2="73" class="bnd"/>
          <text x="435" y="78" text-anchor="middle" class="lbl">C</text>
          <line x1="447" y1="73" x2="503" y2="73" class="bnd"/>
          <text x="515" y="78" text-anchor="middle" class="lbl">C</text>
          <line x1="527" y1="73" x2="551" y2="73" class="bnd"/><text x="556" y="78" class="br">Br</text>
          <line x1="435" y1="84" x2="435" y2="100" class="bnd"/><line x1="515" y1="84" x2="515" y2="100" class="bnd"/>
          <text x="435" y="114" text-anchor="middle" class="lbl">H</text><text x="515" y="114" text-anchor="middle" class="lbl">H</text>
          <text x="479" y="131" text-anchor="middle" class="sub">1,2-dibromoethane (không màu)</text>
        </svg>`
      },
      "acetic-structure": {
        caption: "Nhóm carboxyl (–COOH) quyết định tính acid đặc trưng của Acetic Acid (CH₃–COOH)",
        svg: `<svg viewBox="0 0 460 175" width="440" height="168" xmlns="http://www.w3.org/2000/svg">
          <style>
            .lbl { font: 700 15px Inter, sans-serif; fill: currentColor; }
            .bnd { stroke: currentColor; stroke-width: 2.3; }
          </style>
          <rect x="24" y="20" width="142" height="122" rx="16" fill="rgba(100,116,139,0.08)" stroke="rgba(100,116,139,0.35)" stroke-dasharray="5 4"/>
          <rect x="184" y="16" width="242" height="130" rx="16" fill="rgba(220,38,38,0.09)" stroke="rgba(220,38,38,0.45)" stroke-width="1.8"/>
          <text x="115" y="46" text-anchor="middle" class="lbl">H</text>
          <line x1="115" y1="52" x2="115" y2="74" class="bnd"/>
          <text x="55" y="92" text-anchor="middle" class="lbl">H</text>
          <line x1="68" y1="86" x2="100" y2="86" class="bnd"/>
          <text x="115" y="92" text-anchor="middle" class="lbl">C</text>
          <line x1="115" y1="98" x2="115" y2="119" class="bnd"/>
          <text x="115" y="136" text-anchor="middle" class="lbl">H</text>

          <line x1="129" y1="86" x2="220" y2="86" class="bnd"/>

          <text x="235" y="92" text-anchor="middle" class="lbl">C</text>
          <line x1="231" y1="74" x2="231" y2="48" stroke="#dc2626" stroke-width="2.4"/>
          <line x1="239" y1="74" x2="239" y2="48" stroke="#dc2626" stroke-width="2.4"/>
          <text x="235" y="41" text-anchor="middle" fill="#dc2626" font-weight="800" font-size="15">O</text>
          <line x1="250" y1="86" x2="292" y2="86" class="bnd"/>
          <text x="310" y="92" text-anchor="middle" fill="#dc2626" font-weight="800" font-size="15">O</text>
          <line x1="326" y1="86" x2="365" y2="86" class="bnd"/>
          <text x="382" y="92" text-anchor="middle" fill="#dc2626" font-weight="800" font-size="15">H</text>

          <text x="95" y="162" text-anchor="middle" font-size="12" font-weight="600" fill="#64748b">Nhóm –CH₃ (methyl)</text>
          <text x="305" y="164" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">Nhóm –COOH (gây tính acid)</text>
        </svg>`
      },
      "mendel-punnett": {
        caption: "Bảng Punnett phép lai F₁ × F₁ (Aa × Aa) cho F₂: 1 AA : 2 Aa : 1 aa (3 hoa tím : 1 hoa trắng)",
        svg: `<svg viewBox="0 0 420 200" width="400" height="190" xmlns="http://www.w3.org/2000/svg">
          <rect x="115" y="46" width="120" height="65" rx="8" fill="rgba(99,102,241,0.18)" stroke="#6366f1" stroke-width="1.5"/>
          <rect x="245" y="46" width="120" height="65" rx="8" fill="rgba(99,102,241,0.12)" stroke="#6366f1" stroke-width="1.5"/>
          <rect x="115" y="121" width="120" height="65" rx="8" fill="rgba(99,102,241,0.12)" stroke="#6366f1" stroke-width="1.5"/>
          <rect x="245" y="121" width="120" height="65" rx="8" fill="rgba(148,163,184,0.15)" stroke="#94a3b8" stroke-width="1.5"/>
          <text x="175" y="28" text-anchor="middle" font-size="15" font-weight="800" fill="#6366f1">♂ A</text>
          <text x="305" y="28" text-anchor="middle" font-size="15" font-weight="800" fill="#64748b">♂ a</text>
          <text x="80" y="84" text-anchor="middle" font-size="15" font-weight="800" fill="#6366f1">♀ A</text>
          <text x="80" y="159" text-anchor="middle" font-size="15" font-weight="800" fill="#64748b">♀ a</text>
          <text x="175" y="76" text-anchor="middle" font-size="18" font-weight="800" fill="currentColor">AA</text>
          <text x="175" y="97" text-anchor="middle" font-size="11.5" fill="#6366f1" font-weight="600">Hoa tím (trội)</text>
          <text x="305" y="76" text-anchor="middle" font-size="18" font-weight="800" fill="currentColor">Aa</text>
          <text x="305" y="97" text-anchor="middle" font-size="11.5" fill="#6366f1" font-weight="600">Hoa tím (dị hợp)</text>
          <text x="175" y="151" text-anchor="middle" font-size="18" font-weight="800" fill="currentColor">Aa</text>
          <text x="175" y="172" text-anchor="middle" font-size="11.5" fill="#6366f1" font-weight="600">Hoa tím (dị hợp)</text>
          <text x="305" y="151" text-anchor="middle" font-size="18" font-weight="800" fill="currentColor">aa</text>
          <text x="305" y="172" text-anchor="middle" font-size="11.5" fill="#64748b" font-weight="600">Hoa trắng (lặn)</text>
        </svg>`
      },
      "electromagnetic-induction": {
        caption: "Đưa nam châm lại gần hoặc ra xa ⇒ số đường sức từ qua tiết diện cuộn dây biến thiên ⇒ kim điện kế lệch",
        svg: `<svg viewBox="0 0 560 175" width="540" height="168" xmlns="http://www.w3.org/2000/svg">
          <!-- Field lines -->
          <path d="M 185 72 Q 260 32 340 60" fill="none" stroke="#0d9488" stroke-width="1.6" stroke-dasharray="5 4"/>
          <path d="M 185 88 L 350 88" fill="none" stroke="#0d9488" stroke-width="1.8"/>
          <path d="M 185 104 Q 260 144 340 116" fill="none" stroke="#0d9488" stroke-width="1.6" stroke-dasharray="5 4"/>
          <!-- Magnet -->
          <rect x="44" y="66" width="70" height="44" rx="6" fill="#2563eb"/>
          <rect x="114" y="66" width="70" height="44" rx="6" fill="#dc2626"/>
          <text x="79" y="94" text-anchor="middle" fill="#fff" font-weight="800" font-size="16">S</text>
          <text x="149" y="94" text-anchor="middle" fill="#fff" font-weight="800" font-size="16">N</text>
          <!-- Motion arrow -->
          <line x1="120" y1="42" x2="200" y2="42" stroke="#d97706" stroke-width="3"/>
          <polygon points="204,42 192,35 192,49" fill="#d97706"/>
          <text x="160" y="30" text-anchor="middle" fill="#d97706" font-weight="700" font-size="12">Chuyển động (lại gần / ra xa)</text>
          <!-- Coil loops -->
          <g fill="none" stroke="#b45309" stroke-width="5">
            <ellipse cx="290" cy="88" rx="14" ry="42"/>
            <ellipse cx="310" cy="88" rx="14" ry="42"/>
            <ellipse cx="330" cy="88" rx="14" ry="42"/>
            <ellipse cx="350" cy="88" rx="14" ry="42"/>
          </g>
          <!-- Wires to galvanometer -->
          <polyline points="290,130 290,152 465,152 465,118" fill="none" stroke="currentColor" stroke-width="2.2"/>
          <polyline points="350,130 350,142 445,142 445,118" fill="none" stroke="currentColor" stroke-width="2.2"/>
          <!-- Galvanometer -->
          <circle cx="455" cy="82" r="36" fill="var(--bg-elevated)" stroke="currentColor" stroke-width="2.4"/>
          <line x1="455" y1="88" x2="474" y2="62" stroke="#dc2626" stroke-width="2.6"/>
          <circle cx="455" cy="88" r="3.5" fill="currentColor"/>
          <text x="455" y="108" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">Điện kế G</text>
          <text x="455" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="#16a34a">Xuất hiện i(cư)!</text>
        </svg>`
      }
    };
    const item = map[key];
    if (!item) return "";
    return `<div class="diagram-wrap">${item.svg}<div class="diagram-caption">${Utils.esc(item.caption)}</div></div>`;
  }
};
