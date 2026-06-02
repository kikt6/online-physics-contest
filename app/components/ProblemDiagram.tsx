// 物理問題のSVG図解コンポーネント

const svgProps = {
  viewBox: "0 0 400 220",
  className: "w-full max-w-md mx-auto",
  xmlns: "http://www.w3.org/2000/svg",
};

const style = {
  stroke: "#94a3b8",
  fill: "none",
  text: "#e2e8f0",
  dim: "#64748b",
  blue: "#60a5fa",
  green: "#4ade80",
  yellow: "#facc15",
  red: "#f87171",
  orange: "#fb923c",
};

/* ── 力学 ── */

function Mechanics001() {
  return (
    <svg {...svgProps} viewBox="0 0 420 140">
      {/* Ground line */}
      <line x1="20" y1="110" x2="400" y2="110" stroke={style.dim} strokeWidth="1.5"/>
      {/* Block A */}
      <rect x="40" y="70" width="60" height="40" rx="4" fill="#1e3a5f" stroke={style.blue} strokeWidth="1.5"/>
      <text x="70" y="95" textAnchor="middle" fill={style.blue} fontSize="14" fontWeight="bold">A</text>
      <text x="70" y="65" textAnchor="middle" fill={style.dim} fontSize="11">m</text>
      {/* Block B */}
      <rect x="170" y="60" width="80" height="50" rx="4" fill="#1a3324" stroke={style.green} strokeWidth="1.5"/>
      <text x="210" y="90" textAnchor="middle" fill={style.green} fontSize="14" fontWeight="bold">B</text>
      <text x="210" y="55" textAnchor="middle" fill={style.dim} fontSize="11">M</text>
      {/* Block C */}
      <rect x="310" y="70" width="60" height="40" rx="4" fill="#1e3a5f" stroke={style.blue} strokeWidth="1.5"/>
      <text x="340" y="95" textAnchor="middle" fill={style.blue} fontSize="14" fontWeight="bold">C</text>
      <text x="340" y="65" textAnchor="middle" fill={style.dim} fontSize="11">m</text>
      {/* Arrow v₀ */}
      <defs>
        <marker id="arr" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
          <polygon points="0 0, 8 3, 0 6" fill={style.yellow}/>
        </marker>
      </defs>
      <line x1="15" y1="90" x2="38" y2="90" stroke={style.yellow} strokeWidth="2" markerEnd="url(#arr)"/>
      <text x="12" y="83" fill={style.yellow} fontSize="12">v₀</text>
      {/*静止ラベル */}
      <text x="210" y="128" textAnchor="middle" fill={style.dim} fontSize="10">静止</text>
      <text x="340" y="128" textAnchor="middle" fill={style.dim} fontSize="10">静止</text>
    </svg>
  );
}

function Mechanics002() {
  return (
    <svg {...svgProps} viewBox="0 0 400 260">
      {/* Earth */}
      <circle cx="200" cy="130" r="32" fill="#1e3a5f" stroke={style.blue} strokeWidth="1.5"/>
      <text x="200" y="135" textAnchor="middle" fill={style.blue} fontSize="11">地球</text>
      {/* Ellipse orbit */}
      <ellipse cx="200" cy="130" rx="150" ry="95" fill="none" stroke={style.dim} strokeWidth="1" strokeDasharray="5,3"/>
      {/* Focus dot (center of Earth is one focus) */}
      {/* Periapsis point */}
      <circle cx="52" cy="130" r="5" fill={style.yellow}/>
      <text x="35" y="120" fill={style.yellow} fontSize="11">近地点</text>
      <text x="35" y="147" fill={style.dim} fontSize="10">r₁, v₁</text>
      {/* Apoapsis point */}
      <circle cx="348" cy="130" r="5" fill={style.orange}/>
      <text x="310" y="120" fill={style.orange} fontSize="11">遠地点</text>
      <text x="310" y="147" fill={style.dim} fontSize="10">r₂, v₂</text>
      {/* r₁ line */}
      <line x1="200" y1="130" x2="52" y2="130" stroke={style.dim} strokeWidth="1" strokeDasharray="3,2"/>
      <text x="126" y="125" textAnchor="middle" fill={style.dim} fontSize="10">r₁</text>
      {/* r₂ line */}
      <line x1="200" y1="130" x2="348" y2="130" stroke={style.dim} strokeWidth="1" strokeDasharray="3,2"/>
      <text x="274" y="125" textAnchor="middle" fill={style.dim} fontSize="10">r₂</text>
      {/* Velocity arrows */}
      <defs>
        <marker id="arrW" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto">
          <polygon points="0 0, 7 2.5, 0 5" fill={style.yellow}/>
        </marker>
        <marker id="arrO" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto">
          <polygon points="0 0, 7 2.5, 0 5" fill={style.orange}/>
        </marker>
      </defs>
      <line x1="52" y1="130" x2="52" y2="95" stroke={style.yellow} strokeWidth="1.5" markerEnd="url(#arrW)"/>
      <text x="58" y="110" fill={style.yellow} fontSize="11">v₁</text>
      <line x1="348" y1="130" x2="348" y2="165" stroke={style.orange} strokeWidth="1.5" markerEnd="url(#arrO)"/>
      <text x="354" y="155" fill={style.orange} fontSize="11">v₂</text>
      {/* Long axis label */}
      <text x="200" y="250" textAnchor="middle" fill={style.dim} fontSize="10">長半径 a = (r₁+r₂)/2</text>
    </svg>
  );
}

function Mechanics003() {
  return (
    <svg {...svgProps} viewBox="0 0 420 160">
      {/* Wall right */}
      <rect x="370" y="30" width="20" height="120" fill="#374151" stroke={style.dim} strokeWidth="1"/>
      {/* Wall hatch */}
      {[40,55,70,85,100,115,130].map((y) => (
        <line key={y} x1="370" y1={y} x2="385" y2={y-15} stroke={style.dim} strokeWidth="1"/>
      ))}
      {/* Ground */}
      <line x1="20" y1="130" x2="395" y2="130" stroke={style.dim} strokeWidth="1.5"/>
      {/* Block A */}
      <rect x="30" y="90" width="55" height="40" rx="3" fill="#1e3a5f" stroke={style.blue} strokeWidth="1.5"/>
      <text x="57" y="115" textAnchor="middle" fill={style.blue} fontSize="14" fontWeight="bold">A</text>
      {/* Spring 1 (between A and B) */}
      {[0,1,2,3,4,5,6,7].map((i) => (
        <line key={i}
          x1={85 + i*18}
          y1={i%2===0 ? 105 : 120}
          x2={85 + (i+1)*18}
          y2={i%2===0 ? 120 : 105}
          stroke={style.yellow} strokeWidth="1.5"
        />
      ))}
      <text x="130" y="85" textAnchor="middle" fill={style.yellow} fontSize="11">k</text>
      {/* Block B */}
      <rect x="229" y="90" width="55" height="40" rx="3" fill="#1a3324" stroke={style.green} strokeWidth="1.5"/>
      <text x="256" y="115" textAnchor="middle" fill={style.green} fontSize="14" fontWeight="bold">B</text>
      {/* Spring 2 (B to wall) */}
      {[0,1,2,3,4,5,6,7].map((i) => (
        <line key={i}
          x1={284 + i*11}
          y1={i%2===0 ? 105 : 120}
          x2={284 + (i+1)*11}
          y2={i%2===0 ? 120 : 105}
          stroke={style.yellow} strokeWidth="1.5"
        />
      ))}
      <text x="326" y="85" textAnchor="middle" fill={style.yellow} fontSize="11">k</text>
      {/* Arrow v₀ */}
      <defs>
        <marker id="arrY2" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
          <polygon points="0 0, 8 3, 0 6" fill={style.yellow}/>
        </marker>
      </defs>
      <line x1="10" y1="110" x2="28" y2="110" stroke={style.yellow} strokeWidth="2" markerEnd="url(#arrY2)"/>
      <text x="6" y="103" fill={style.yellow} fontSize="11">v₀</text>
      {/* 質量ラベル */}
      <text x="57" y="145" textAnchor="middle" fill={style.dim} fontSize="10">m</text>
      <text x="256" y="145" textAnchor="middle" fill={style.dim} fontSize="10">M</text>
    </svg>
  );
}

function Mechanics004() {
  return (
    <svg {...svgProps} viewBox="0 0 380 220">
      {/* Inclined plane */}
      <polygon points="30,190 300,190 300,60" fill="#1f2937" stroke={style.dim} strokeWidth="1.5"/>
      {/* Hatch */}
      {[0,1,2,3,4,5].map((i) => (
        <line key={i} x1={30+i*45} y1={190} x2={30+i*45+15} y2={205} stroke={style.dim} strokeWidth="1"/>
      ))}
      {/* Angle θ */}
      <path d="M 80,190 A 50,50 0 0,1 80,152" fill="none" stroke={style.yellow} strokeWidth="1.5"/>
      <text x="92" y="178" fill={style.yellow} fontSize="13">θ</text>
      {/* Ball on slope */}
      <circle cx="185" cy="128" r="22" fill="#1e3a5f" stroke={style.blue} strokeWidth="2"/>
      <text x="185" y="133" textAnchor="middle" fill={style.blue} fontSize="11">M,R</text>
      {/* Gravity arrow */}
      <defs>
        <marker id="arrG" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto">
          <polygon points="0 0, 7 2.5, 0 5" fill={style.red}/>
        </marker>
        <marker id="arrF" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto">
          <polygon points="0 0, 7 2.5, 0 5" fill={style.green}/>
        </marker>
      </defs>
      <line x1="185" y1="150" x2="185" y2="185" stroke={style.red} strokeWidth="1.5" markerEnd="url(#arrG)"/>
      <text x="192" y="174" fill={style.red} fontSize="10">Mg</text>
      {/* Friction arrow (up the slope) */}
      <line x1="172" y1="140" x2="148" y2="116" stroke={style.green} strokeWidth="1.5" markerEnd="url(#arrF)"/>
      <text x="130" y="113" fill={style.green} fontSize="10">f</text>
      {/* Rotation arrow */}
      <path d="M 200,125 A 15,15 0 0,1 185,110" fill="none" stroke={style.orange} strokeWidth="1.5" markerEnd="url(#arrG)"/>
      <text x="205" y="115" fill={style.orange} fontSize="10">α</text>
      {/* acceleration arrow */}
      <line x1="210" y1="140" x2="240" y2="165" stroke={style.yellow} strokeWidth="1.5" markerEnd="url(#arrG)"/>
      <text x="245" y="162" fill={style.yellow} fontSize="10">a</text>
    </svg>
  );
}

function Mechanics005() {
  return (
    <svg {...svgProps} viewBox="0 0 360 260">
      {/* Earth circle */}
      <circle cx="180" cy="130" r="100" fill="#0f172a" stroke={style.blue} strokeWidth="1.5"/>
      {/* Earth fill with gradient effect */}
      <circle cx="180" cy="130" r="99" fill="#1e3a5f" opacity="0.3"/>
      {/* Center dot */}
      <circle cx="180" cy="130" r="3" fill={style.yellow}/>
      <text x="188" y="128" fill={style.yellow} fontSize="10">O</text>
      {/* Tunnel (chord) */}
      <line x1="80" y1="75" x2="280" y2="185" stroke={style.green} strokeWidth="2.5"/>
      {/* Perpendicular distance d */}
      <line x1="180" y1="130" x2="180" y2="130" stroke={style.dim} strokeWidth="1"/>
      {/* Foot of perpendicular from center to tunnel */}
      <line x1="180" y1="130" x2="163" y2="114" stroke={style.orange} strokeWidth="1.5" strokeDasharray="4,2"/>
      <text x="157" y="107" fill={style.orange} fontSize="11">d</text>
      {/* Particle on tunnel */}
      <circle cx="175" cy="137" r="6" fill={style.yellow}/>
      <text x="183" y="147" fill={style.yellow} fontSize="10">m</text>
      {/* Radius R label */}
      <line x1="180" y1="130" x2="267" y2="70" stroke={style.dim} strokeWidth="1" strokeDasharray="3,2"/>
      <text x="233" y="88" fill={style.dim} fontSize="10">R</text>
      {/* Gravity force arrow */}
      <defs>
        <marker id="arrR" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto">
          <polygon points="0 0, 7 2.5, 0 5" fill={style.red}/>
        </marker>
      </defs>
      <line x1="175" y1="137" x2="179" y2="131" stroke={style.red} strokeWidth="1.5" markerEnd="url(#arrR)"/>
      <text x="157" y="125" fill={style.red} fontSize="9">F∝r</text>
      {/* Label */}
      <text x="180" y="250" textAnchor="middle" fill={style.dim} fontSize="10">ρ一様な地球、非中心トンネル</text>
    </svg>
  );
}

function Mechanics007() {
  return (
    <svg {...svgProps} viewBox="0 0 440 160">
      {/* Left wall */}
      <rect x="10" y="30" width="15" height="110" fill="#374151" stroke={style.dim} strokeWidth="1"/>
      {[40,55,70,85,100,115,125].map((y) => (
        <line key={y} x1="10" y1={y} x2="25" y2={y-15} stroke={style.dim} strokeWidth="1"/>
      ))}
      {/* Right wall */}
      <rect x="415" y="30" width="15" height="110" fill="#374151" stroke={style.dim} strokeWidth="1"/>
      {[40,55,70,85,100,115,125].map((y) => (
        <line key={y} x1="415" y1={y} x2="430" y2={y-15} stroke={style.dim} strokeWidth="1"/>
      ))}
      {/* Ground */}
      <line x1="10" y1="130" x2="430" y2="130" stroke={style.dim} strokeWidth="1.5"/>
      {/* Spring left (wall to m₁) */}
      {[0,1,2,3,4,5,6].map((i) => (
        <line key={i}
          x1={25+i*15} y1={i%2===0 ? 100 : 115}
          x2={25+(i+1)*15} y2={i%2===0 ? 115 : 100}
          stroke={style.yellow} strokeWidth="1.5"/>
      ))}
      <text x="65" y="85" textAnchor="middle" fill={style.yellow} fontSize="11">k</text>
      {/* Mass m₁ */}
      <rect x="130" y="90" width="55" height="40" rx="3" fill="#1e3a5f" stroke={style.blue} strokeWidth="2"/>
      <text x="157" y="115" textAnchor="middle" fill={style.blue} fontSize="13" fontWeight="bold">m₁</text>
      {/* Center spring (m₁ to m₂) */}
      {[0,1,2,3,4,5,6].map((i) => (
        <line key={i}
          x1={185+i*15} y1={i%2===0 ? 100 : 115}
          x2={185+(i+1)*15} y2={i%2===0 ? 115 : 100}
          stroke={style.red} strokeWidth="1.5"/>
      ))}
      <text x="220" y="85" textAnchor="middle" fill={style.red} fontSize="11">K</text>
      {/* Mass m₂ */}
      <rect x="290" y="90" width="55" height="40" rx="3" fill="#1a3324" stroke={style.green} strokeWidth="2"/>
      <text x="317" y="115" textAnchor="middle" fill={style.green} fontSize="13" fontWeight="bold">m₂</text>
      {/* Spring right (m₂ to wall) */}
      {[0,1,2,3,4,5,6].map((i) => (
        <line key={i}
          x1={345+i*10} y1={i%2===0 ? 100 : 115}
          x2={345+(i+1)*10} y2={i%2===0 ? 115 : 100}
          stroke={style.yellow} strokeWidth="1.5"/>
      ))}
      <text x="373" y="85" textAnchor="middle" fill={style.yellow} fontSize="11">k</text>
      {/* Displacement arrows */}
      <defs>
        <marker id="arrB2" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto">
          <polygon points="0 0, 7 2.5, 0 5" fill={style.blue}/>
        </marker>
        <marker id="arrG2" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto">
          <polygon points="0 0, 7 2.5, 0 5" fill={style.green}/>
        </marker>
      </defs>
      <line x1="157" y1="75" x2="175" y2="75" stroke={style.blue} strokeWidth="1.5" markerEnd="url(#arrB2)"/>
      <text x="160" y="70" fill={style.blue} fontSize="10">x₁</text>
      <line x1="317" y1="75" x2="335" y2="75" stroke={style.green} strokeWidth="1.5" markerEnd="url(#arrG2)"/>
      <text x="320" y="70" fill={style.green} fontSize="10">x₂</text>
    </svg>
  );
}

function Mechanics008() {
  return (
    <svg {...svgProps} viewBox="0 0 360 260">
      {/* Loop track */}
      <circle cx="180" cy="130" r="85" fill="none" stroke={style.dim} strokeWidth="3"/>
      {/* Ground at bottom of loop */}
      <line x1="30" y1="215" x2="330" y2="215" stroke={style.dim} strokeWidth="1.5"/>
      {/* Ground hatch */}
      {[0,1,2,3,4,5,6,7,8].map((i) => (
        <line key={i} x1={30+i*37} y1={215} x2={30+i*37+12} y2={228} stroke={style.dim} strokeWidth="1"/>
      ))}
      {/* Ball at bottom */}
      <circle cx="180" cy="215" r="10" fill={style.yellow}/>
      {/* Ball at top */}
      <circle cx="180" cy="45" r="10" fill={style.blue}/>
      {/* Normal force at bottom (up) */}
      <defs>
        <marker id="arrN" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto">
          <polygon points="0 0, 7 2.5, 0 5" fill={style.green}/>
        </marker>
        <marker id="arrMg" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto">
          <polygon points="0 0, 7 2.5, 0 5" fill={style.red}/>
        </marker>
      </defs>
      <line x1="180" y1="205" x2="180" y2="170" stroke={style.green} strokeWidth="2" markerEnd="url(#arrN)"/>
      <text x="186" y="185" fill={style.green} fontSize="10">N</text>
      <line x1="180" y1="225" x2="180" y2="248" stroke={style.red} strokeWidth="2" markerEnd="url(#arrMg)"/>
      <text x="186" y="243" fill={style.red} fontSize="10">mg</text>
      {/* Normal force at top (down) */}
      <line x1="180" y1="55" x2="180" y2="78" stroke={style.green} strokeWidth="2" markerEnd="url(#arrN)"/>
      <text x="186" y="70" fill={style.green} fontSize="10">N</text>
      <line x1="180" y1="35" x2="180" y2="12" stroke={style.red} strokeWidth="2" markerEnd="url(#arrMg)"/>
      <text x="186" y="22" fill={style.red} fontSize="10">mg</text>
      {/* Height 2R label */}
      <line x1="30" y1="215" x2="30" y2="45" stroke={style.dim} strokeWidth="1" strokeDasharray="3,2"/>
      <text x="10" y="132" fill={style.dim} fontSize="10">2R</text>
      {/* Velocity arrows */}
      <line x1="195" y1="215" x2="225" y2="215" stroke={style.yellow} strokeWidth="2" markerEnd="url(#arrN)"/>
      <text x="230" y="212" fill={style.yellow} fontSize="10">v_bottom</text>
      <line x1="180" y1="45" x2="215" y2="45" stroke={style.blue} strokeWidth="2" markerEnd="url(#arrN)"/>
      <text x="220" y="42" fill={style.blue} fontSize="10">v_top</text>
    </svg>
  );
}

function Mechanics009() {
  return (
    <svg {...svgProps} viewBox="0 0 300 250">
      {/* Wall (right) */}
      <rect x="230" y="10" width="20" height="220" fill="#374151" stroke={style.dim} strokeWidth="1"/>
      {[20,40,60,80,100,120,140,160,180,200,215].map((y) => (
        <line key={y} x1="230" y1={y} x2="245" y2={y-15} stroke={style.dim} strokeWidth="1"/>
      ))}
      {/* Floor */}
      <line x1="30" y1="220" x2="260" y2="220" stroke={style.dim} strokeWidth="1.5"/>
      {[0,1,2,3,4,5,6].map((i) => (
        <line key={i} x1={30+i*35} y1={220} x2={30+i*35+12} y2={233} stroke={style.dim} strokeWidth="1"/>
      ))}
      {/* Ladder */}
      <line x1="75" y1="218" x2="229" y2="60" stroke={style.blue} strokeWidth="4"/>
      {/* Angle θ */}
      <path d="M 105,218 A 40,40 0 0,1 104,180" fill="none" stroke={style.yellow} strokeWidth="1.5"/>
      <text x="115" y="200" fill={style.yellow} fontSize="12">θ</text>
      {/* Center of mass of ladder */}
      <circle cx="152" cy="139" r="5" fill={style.orange}/>
      {/* Weight arrow from center */}
      <defs>
        <marker id="arrD" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto">
          <polygon points="0 0, 7 2.5, 0 5" fill={style.red}/>
        </marker>
        <marker id="arrU" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto">
          <polygon points="0 0, 7 2.5, 0 5" fill={style.green}/>
        </marker>
        <marker id="arrH" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto">
          <polygon points="0 0, 7 2.5, 0 5" fill={style.blue}/>
        </marker>
      </defs>
      <line x1="152" y1="139" x2="152" y2="168" stroke={style.red} strokeWidth="2" markerEnd="url(#arrD)"/>
      <text x="158" y="162" fill={style.red} fontSize="10">Mg</text>
      {/* Normal from floor */}
      <line x1="75" y1="218" x2="75" y2="190" stroke={style.green} strokeWidth="2" markerEnd="url(#arrU)"/>
      <text x="55" y="198" fill={style.green} fontSize="10">N_f</text>
      {/* Friction from floor */}
      <line x1="75" y1="218" x2="105" y2="218" stroke={style.orange} strokeWidth="2" markerEnd="url(#arrU)"/>
      <text x="82" y="235" fill={style.orange} fontSize="10">f</text>
      {/* Normal from wall */}
      <line x1="229" y1="60" x2="205" y2="60" stroke={style.blue} strokeWidth="2" markerEnd="url(#arrH)"/>
      <text x="200" y="54" fill={style.blue} fontSize="10">N_w</text>
      {/* L label */}
      <text x="40" y="130" fill={style.dim} fontSize="11">L</text>
    </svg>
  );
}

function Mechanics010() {
  return (
    <svg {...svgProps} viewBox="0 0 300 220">
      {/* Water */}
      <rect x="30" y="110" width="240" height="90" rx="4" fill="#0f2540" stroke="#1d4ed8" strokeWidth="1" opacity="0.7"/>
      <text x="155" y="170" textAnchor="middle" fill="#3b82f6" fontSize="11">ρ₀</text>
      {/* Water surface line */}
      <line x1="30" y1="110" x2="270" y2="110" stroke={style.blue} strokeWidth="2" strokeDasharray="6,3"/>
      <text x="278" y="114" fill={style.blue} fontSize="10">水面</text>
      {/* Cylinder */}
      <rect x="120" y="42" width="70" height="148" rx="5" fill="#1e3a5f" stroke={style.blue} strokeWidth="2"/>
      <text x="155" y="90" textAnchor="middle" fill={style.blue} fontSize="11">ρ, A</text>
      {/* H label */}
      <line x1="100" y1="42" x2="100" y2="190" stroke={style.dim} strokeWidth="1"/>
      <line x1="95" y1="42" x2="105" y2="42" stroke={style.dim} strokeWidth="1"/>
      <line x1="95" y1="190" x2="105" y2="190" stroke={style.dim} strokeWidth="1"/>
      <text x="85" y="120" fill={style.dim} fontSize="11">H</text>
      {/* d label */}
      <line x1="200" y1="110" x2="200" y2="190" stroke={style.orange} strokeWidth="1" strokeDasharray="3,2"/>
      <line x1="195" y1="110" x2="205" y2="110" stroke={style.orange} strokeWidth="1"/>
      <line x1="195" y1="190" x2="205" y2="190" stroke={style.orange} strokeWidth="1"/>
      <text x="210" y="153" fill={style.orange} fontSize="11">d</text>
      {/* Buoyancy arrow */}
      <defs>
        <marker id="arrB3" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto">
          <polygon points="0 0, 7 2.5, 0 5" fill={style.green}/>
        </marker>
        <marker id="arrD3" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto">
          <polygon points="0 0, 7 2.5, 0 5" fill={style.red}/>
        </marker>
      </defs>
      <line x1="155" y1="110" x2="155" y2="70" stroke={style.green} strokeWidth="2" markerEnd="url(#arrB3)"/>
      <text x="162" y="88" fill={style.green} fontSize="10">浮力</text>
      <line x1="155" y1="115" x2="155" y2="152" stroke={style.red} strokeWidth="2" markerEnd="url(#arrD3)"/>
      <text x="162" y="140" fill={style.red} fontSize="10">Mg</text>
    </svg>
  );
}

/* ── 電磁気 ── */

function Electro001() {
  return (
    <svg {...svgProps} viewBox="0 0 380 200">
      {/* Top plate */}
      <rect x="40" y="40" width="300" height="18" rx="2" fill="#1e3a5f" stroke={style.blue} strokeWidth="1.5"/>
      <text x="350" y="54" fill={style.blue} fontSize="11">+Q</text>
      {/* Bottom plate */}
      <rect x="40" y="148" width="300" height="18" rx="2" fill="#3a1e1e" stroke={style.red} strokeWidth="1.5"/>
      <text x="350" y="163" fill={style.red} fontSize="11">−Q</text>
      {/* Electric field lines */}
      {[80,130,180,230,280].map((x) => (
        <g key={x}>
          <line x1={x} y1="60" x2={x} y2="146" stroke={style.yellow} strokeWidth="1" strokeDasharray="4,3"/>
          <polygon points={`${x-3},140 ${x},148 ${x+3},140`} fill={style.yellow}/>
        </g>
      ))}
      {/* Dielectric region */}
      <rect x="40" y="100" width="300" height="45" rx="0" fill="#1f2d1f" stroke={style.green} strokeWidth="1" opacity="0.8"/>
      <text x="190" y="128" textAnchor="middle" fill={style.green} fontSize="11">誘電体 εᵣ (厚さ d/2)</text>
      {/* Labels */}
      <text x="10" y="85" fill={style.dim} fontSize="10">d/2</text>
      <line x1="30" y1="60" x2="30" y2="100" stroke={style.dim} strokeWidth="1"/>
      <text x="10" y="128" fill={style.dim} fontSize="10">d/2</text>
      <line x1="30" y1="100" x2="30" y2="148" stroke={style.dim} strokeWidth="1"/>
      {/* V₀ label */}
      <text x="190" y="200" textAnchor="middle" fill={style.dim} fontSize="11">（電源切り離し後）Q₀ 一定</text>
    </svg>
  );
}

function Electro002() {
  return (
    <svg {...svgProps} viewBox="0 0 400 200">
      {/* Rails */}
      <line x1="50" y1="50" x2="360" y2="50" stroke={style.dim} strokeWidth="3"/>
      <line x1="50" y1="160" x2="360" y2="160" stroke={style.dim} strokeWidth="3"/>
      {/* Conducting bar */}
      <rect x="220" y="50" width="12" height="110" rx="2" fill={style.blue} stroke="#93c5fd" strokeWidth="1.5"/>
      <text x="238" y="110" fill={style.blue} fontSize="11">I₂</text>
      {/* Battery */}
      <line x1="50" y1="50" x2="50" y2="80" stroke={style.yellow} strokeWidth="2"/>
      <line x1="36" y1="80" x2="64" y2="80" stroke={style.yellow} strokeWidth="3"/>
      <line x1="42" y1="88" x2="58" y2="88" stroke={style.yellow} strokeWidth="1.5"/>
      <line x1="50" y1="88" x2="50" y2="160" stroke={style.yellow} strokeWidth="2"/>
      <text x="22" y="90" fill={style.yellow} fontSize="11">ε, r</text>
      {/* Magnetic field dots */}
      {[[100,90],[100,130],[150,90],[150,130],[180,90],[180,130]].map(([x,y],i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="5" fill="none" stroke={style.orange} strokeWidth="1"/>
          <circle cx={x} cy={y} r="1.5" fill={style.orange}/>
        </g>
      ))}
      <text x="165" y="35" fill={style.orange} fontSize="10">B（手前方向）</text>
      {/* Force arrow on bar */}
      <defs>
        <marker id="arrF2" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto">
          <polygon points="0 0, 7 2.5, 0 5" fill={style.green}/>
        </marker>
      </defs>
      <line x1="232" y1="105" x2="280" y2="105" stroke={style.green} strokeWidth="2" markerEnd="url(#arrF2)"/>
      <text x="282" y="102" fill={style.green} fontSize="10">F=BIL</text>
      {/* velocity */}
      <line x1="232" y1="90" x2="265" y2="90" stroke={style.yellow} strokeWidth="1.5" markerEnd="url(#arrF2)"/>
      <text x="268" y="88" fill={style.yellow} fontSize="10">v</text>
      {/* Current arrow in rail */}
      <text x="120" y="45" fill={style.dim} fontSize="10">←I</text>
      {/* Bar gap label */}
      <line x1="50" y1="170" x2="220" y2="170" stroke={style.dim} strokeWidth="1" strokeDasharray="3,2"/>
      <text x="135" y="185" textAnchor="middle" fill={style.dim} fontSize="10">L</text>
    </svg>
  );
}

function Electro004() {
  return (
    <svg {...svgProps} viewBox="0 0 400 200">
      {/* Circuit loop */}
      {/* Top wire */}
      <line x1="40" y1="60" x2="360" y2="60" stroke={style.dim} strokeWidth="2"/>
      {/* Bottom wire */}
      <line x1="40" y1="160" x2="360" y2="160" stroke={style.dim} strokeWidth="2"/>
      {/* Left wire */}
      <line x1="40" y1="60" x2="40" y2="160" stroke={style.dim} strokeWidth="2"/>
      {/* Right wire */}
      <line x1="360" y1="60" x2="360" y2="160" stroke={style.dim} strokeWidth="2"/>
      {/* Battery (left) */}
      <line x1="40" y1="80" x2="40" y2="105" stroke={style.dim} strokeWidth="2"/>
      <line x1="28" y1="105" x2="52" y2="105" stroke={style.yellow} strokeWidth="3"/>
      <line x1="33" y1="113" x2="47" y2="113" stroke={style.yellow} strokeWidth="1.5"/>
      <line x1="40" y1="113" x2="40" y2="140" stroke={style.dim} strokeWidth="2"/>
      <text x="55" y="115" fill={style.yellow} fontSize="11">E sinωt</text>
      {/* Resistor (top) */}
      <rect x="90" y="48" width="60" height="24" rx="3" fill="#1f2937" stroke={style.orange} strokeWidth="1.5"/>
      <text x="120" y="63" textAnchor="middle" fill={style.orange} fontSize="12">R</text>
      {/* Inductor (top, middle) */}
      {[0,1,2].map((i) => (
        <path key={i} d={`M ${200+i*20},60 A 10,10 0 0,1 ${220+i*20},60`} fill="none" stroke={style.blue} strokeWidth="2"/>
      ))}
      <text x="230" y="45" fill={style.blue} fontSize="11">L</text>
      {/* Capacitor (right) */}
      <line x1="360" y1="85" x2="360" y2="103" stroke={style.dim} strokeWidth="2"/>
      <line x1="340" y1="103" x2="380" y2="103" stroke={style.green} strokeWidth="2.5"/>
      <line x1="340" y1="113" x2="380" y2="113" stroke={style.green} strokeWidth="2.5"/>
      <line x1="360" y1="113" x2="360" y2="135" stroke={style.dim} strokeWidth="2"/>
      <text x="388" y="112" fill={style.green} fontSize="11">C</text>
      {/* Current arrow */}
      <defs>
        <marker id="arrI" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto">
          <polygon points="0 0, 7 2.5, 0 5" fill={style.yellow}/>
        </marker>
      </defs>
      <line x1="160" y1="60" x2="190" y2="60" stroke={style.yellow} strokeWidth="1.5" markerEnd="url(#arrI)"/>
      <text x="170" y="53" fill={style.yellow} fontSize="10">I</text>
      {/* Resonance label */}
      <text x="200" y="195" textAnchor="middle" fill={style.dim} fontSize="10">共振: ω₀ = 1/√(LC)</text>
    </svg>
  );
}

/* ── 熱力学 ── */

function Thermo001() {
  return (
    <svg {...svgProps} viewBox="0 0 360 240">
      {/* Axes */}
      <line x1="50" y1="210" x2="320" y2="210" stroke={style.dim} strokeWidth="1.5"/>
      <line x1="50" y1="210" x2="50" y2="20" stroke={style.dim} strokeWidth="1.5"/>
      {/* Axis labels */}
      <text x="200" y="228" textAnchor="middle" fill={style.dim} fontSize="12">V</text>
      <text x="30" y="115" fill={style.dim} fontSize="12">P</text>
      {/* State points: 1(260,180) 2(110,145) 3(110,55) 4(260,85) */}
      {/* 1→2 adiabatic compression (curve) */}
      <path d="M 260,180 Q 180,160 110,145" fill="none" stroke={style.blue} strokeWidth="2"/>
      <text x="175" y="175" fill={style.blue} fontSize="10">断熱圧縮</text>
      {/* 2→3 isochoric heating (vertical up) */}
      <line x1="110" y1="145" x2="110" y2="55" stroke={style.red} strokeWidth="2"/>
      <text x="55" y="100" fill={style.red} fontSize="10">等積加熱</text>
      {/* 3→4 adiabatic expansion */}
      <path d="M 110,55 Q 185,65 260,85" fill="none" stroke={style.blue} strokeWidth="2"/>
      <text x="178" y="60" fill={style.blue} fontSize="10">断熱膨張</text>
      {/* 4→1 isochoric cooling */}
      <line x1="260" y1="85" x2="260" y2="180" stroke={style.orange} strokeWidth="2"/>
      <text x="268" y="135" fill={style.orange} fontSize="10">等積冷却</text>
      {/* State labels */}
      <circle cx="260" cy="180" r="4" fill={style.yellow}/>
      <text x="265" y="195" fill={style.yellow} fontSize="11">①</text>
      <circle cx="110" cy="145" r="4" fill={style.yellow}/>
      <text x="90" y="155" fill={style.yellow} fontSize="11">②</text>
      <circle cx="110" cy="55" r="4" fill={style.yellow}/>
      <text x="90" y="52" fill={style.yellow} fontSize="11">③</text>
      <circle cx="260" cy="85" r="4" fill={style.yellow}/>
      <text x="265" y="82" fill={style.yellow} fontSize="11">④</text>
      {/* V labels */}
      <text x="105" y="220" textAnchor="middle" fill={style.dim} fontSize="10">V₂</text>
      <text x="260" y="220" textAnchor="middle" fill={style.dim} fontSize="10">V₁</text>
      {/* Title */}
      <text x="185" y="15" textAnchor="middle" fill={style.dim} fontSize="11">オットーサイクル P-V線図</text>
    </svg>
  );
}

/* ── 波動 ── */

function Wave001() {
  return (
    <svg {...svgProps} viewBox="0 0 400 220">
      {/* Source (left) */}
      <rect x="10" y="80" width="20" height="60" rx="3" fill="#1e3a5f" stroke={style.blue} strokeWidth="1.5"/>
      <text x="20" y="155" textAnchor="middle" fill={style.dim} fontSize="9">光源</text>
      {/* Double slit barrier */}
      <rect x="140" y="20" width="14" height="75" rx="2" fill="#374151" stroke={style.dim} strokeWidth="1.5"/>
      <rect x="140" y="115" width="14" height="85" rx="2" fill="#374151" stroke={style.dim} strokeWidth="1.5"/>
      {/* Slit openings */}
      <rect x="140" y="95" width="14" height="8" rx="0" fill="#0f172a"/>
      <rect x="140" y="117" width="14" height="8" rx="0" fill="#0f172a"/>
      {/* Actually two slits */}
      {/* Slit 1 at y=90, Slit 2 at y=130 */}
      <text x="147" y="88" textAnchor="middle" fill={style.yellow} fontSize="9">S₁</text>
      <text x="147" y="140" textAnchor="middle" fill={style.yellow} fontSize="9">S₂</text>
      {/* Waves from S₁ */}
      {[1,2,3,4].map((i) => (
        <path key={i} d={`M 155,93 A ${i*35},${i*35} 0 0,1 ${155+i*35*0.6},${93-i*35*0.8}`}
          fill="none" stroke="#60a5fa" strokeWidth="0.8" opacity="0.5"/>
      ))}
      {[1,2,3,4].map((i) => (
        <path key={i} d={`M 155,93 A ${i*35},${i*35} 0 0,0 ${155+i*35*0.6},${93+i*35*0.8}`}
          fill="none" stroke="#60a5fa" strokeWidth="0.8" opacity="0.5"/>
      ))}
      {/* Waves from S₂ */}
      {[1,2,3,4].map((i) => (
        <path key={i} d={`M 155,127 A ${i*35},${i*35} 0 0,1 ${155+i*35*0.6},${127-i*35*0.8}`}
          fill="none" stroke="#60a5fa" strokeWidth="0.8" opacity="0.5"/>
      ))}
      {[1,2,3,4].map((i) => (
        <path key={i} d={`M 155,127 A ${i*35},${i*35} 0 0,0 ${155+i*35*0.6},${127+i*35*0.8}`}
          fill="none" stroke="#60a5fa" strokeWidth="0.8" opacity="0.5"/>
      ))}
      {/* Screen */}
      <rect x="370" y="20" width="12" height="185" rx="2" fill="#1f2937" stroke={style.dim} strokeWidth="1.5"/>
      {/* Fringe pattern on screen */}
      {[0,1,2,3,4].map((i) => {
        const y = 110 + i * 18;
        const y2 = 110 - i * 18;
        const br = i === 0 ? 1.0 : 0.8 - i*0.15;
        return (
          <g key={i}>
            <rect x="370" y={y-4} width="12" height="8" fill={`rgba(250,204,21,${br})`}/>
            {i !== 0 && <rect x="370" y={y2-4} width="12" height="8" fill={`rgba(250,204,21,${br})`}/>}
          </g>
        );
      })}
      {/* Labels */}
      <text x="385" y="113" fill={style.yellow} fontSize="9">m=0</text>
      <text x="385" y="95" fill={style.dim} fontSize="9">m=1</text>
      <text x="385" y="131" fill={style.dim} fontSize="9">m=-1</text>
      {/* L label */}
      <line x1="155" y1="200" x2="370" y2="200" stroke={style.dim} strokeWidth="1"/>
      <text x="262" y="215" textAnchor="middle" fill={style.dim} fontSize="10">L</text>
      {/* d label */}
      <line x1="130" y1="93" x2="130" y2="127" stroke={style.orange} strokeWidth="1"/>
      <text x="118" y="113" fill={style.orange} fontSize="10">d</text>
    </svg>
  );
}

function Wave002() {
  return (
    <svg {...svgProps} viewBox="0 0 400 200">
      {/* Motion direction */}
      <defs>
        <marker id="arrBk" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto">
          <polygon points="0 0, 7 2.5, 0 5" fill={style.yellow}/>
        </marker>
      </defs>
      {/* Past positions of source */}
      {[0,1,2,3].map((i) => (
        <circle key={i} cx={320-i*70} cy={100} r={3-i*0.3} fill={style.dim} opacity={0.5-i*0.1}/>
      ))}
      {/* Wavefronts (circles from past positions) */}
      <circle cx="110" cy="100" r="70" fill="none" stroke={style.blue} strokeWidth="1" opacity="0.7" strokeDasharray="4,3"/>
      <circle cx="180" cy="100" r="50" fill="none" stroke={style.blue} strokeWidth="1" opacity="0.6" strokeDasharray="4,3"/>
      <circle cx="250" cy="100" r="28" fill="none" stroke={style.blue} strokeWidth="1" opacity="0.5" strokeDasharray="4,3"/>
      <circle cx="320" cy="100" r="10" fill="none" stroke={style.blue} strokeWidth="1" opacity="0.4" strokeDasharray="4,3"/>
      {/* Source (current position) */}
      <circle cx="320" cy="100" r="8" fill={style.yellow}/>
      <text x="325" y="88" fill={style.yellow} fontSize="11">音源</text>
      {/* Velocity arrow */}
      <line x1="270" y1="100" x2="310" y2="100" stroke={style.yellow} strokeWidth="2" markerEnd="url(#arrBk)"/>
      <text x="276" y="93" fill={style.yellow} fontSize="10">v_s</text>
      {/* Shock wave cone (when vs > Vs) */}
      <line x1="320" y1="100" x2="160" y2="27" stroke={style.red} strokeWidth="2"/>
      <line x1="320" y1="100" x2="160" y2="173" stroke={style.red} strokeWidth="2"/>
      {/* Mach angle */}
      <path d="M 290,100 A 30,30 0 0,1 280,73" fill="none" stroke={style.orange} strokeWidth="1.5"/>
      <text x="255" y="85" fill={style.orange} fontSize="10">θ</text>
      <text x="130" y="18" fill={style.red} fontSize="10">衝撃波面</text>
      {/* sinθ label */}
      <text x="200" y="190" textAnchor="middle" fill={style.dim} fontSize="10">sinθ = V_s / v_s = 1/M</text>
    </svg>
  );
}

function Atomic001() {
  return (
    <svg {...svgProps} viewBox="0 0 380 200">
      {/* Metal surface */}
      <rect x="30" y="130" width="320" height="50" rx="4" fill="#1f2937" stroke={style.dim} strokeWidth="1.5"/>
      {/* Metal hatch */}
      {[0,1,2,3,4,5,6,7].map((i) => (
        <line key={i} x1={30+i*40} y1={130} x2={30+i*40+20} y2={115} stroke={style.dim} strokeWidth="1" opacity="0.5"/>
      ))}
      <text x="190" y="158" textAnchor="middle" fill={style.dim} fontSize="11">金属 (仕事関数 W)</text>
      {/* Photon (wavy line) */}
      <path d="M 20,80 Q 35,65 50,80 Q 65,95 80,80 Q 95,65 110,80 Q 125,95 140,80" fill="none" stroke={style.yellow} strokeWidth="2"/>
      <text x="80" y="60" textAnchor="middle" fill={style.yellow} fontSize="11">光子 hf</text>
      {/* Arrow photon direction */}
      <defs>
        <marker id="arrY3" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto">
          <polygon points="0 0, 7 2.5, 0 5" fill={style.yellow}/>
        </marker>
        <marker id="arrB4" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto">
          <polygon points="0 0, 7 2.5, 0 5" fill={style.blue}/>
        </marker>
      </defs>
      <line x1="140" y1="80" x2="168" y2="110" stroke={style.yellow} strokeWidth="1.5" markerEnd="url(#arrY3)"/>
      {/* Electrons in metal */}
      <circle cx="160" cy="148" r="5" fill={style.blue} opacity="0.7"/>
      <circle cx="220" cy="152" r="5" fill={style.blue} opacity="0.7"/>
      <circle cx="270" cy="145" r="5" fill={style.blue} opacity="0.7"/>
      {/* Ejected electron */}
      <circle cx="220" cy="90" r="6" fill={style.green}/>
      <line x1="175" y1="120" x2="215" y2="95" stroke={style.green} strokeWidth="1.5" markerEnd="url(#arrB4)"/>
      <text x="230" y="88" fill={style.green} fontSize="11">e⁻</text>
      <text x="230" y="105" fill={style.green} fontSize="10">K = hf − W</text>
      {/* Energy diagram (right) */}
      <line x1="310" y1="130" x2="370" y2="130" stroke={style.dim} strokeWidth="1.5"/>
      <line x1="310" y1="85" x2="370" y2="85" stroke={style.blue} strokeWidth="1.5" strokeDasharray="4,2"/>
      <text x="375" y="90" fill={style.blue} fontSize="9">hf</text>
      <line x1="310" y1="115" x2="370" y2="115" stroke={style.red} strokeWidth="1.5" strokeDasharray="4,2"/>
      <text x="375" y="119" fill={style.red} fontSize="9">W</text>
      <line x1="340" y1="85" x2="340" y2="130" stroke={style.dim} strokeWidth="1" strokeDasharray="2,2"/>
      <text x="344" y="110" fill={style.green} fontSize="9">K</text>
    </svg>
  );
}

function Atomic003() {
  return (
    <svg {...svgProps} viewBox="0 0 360 240">
      {/* Nucleus */}
      <circle cx="180" cy="130" r="10" fill="#7f1d1d" stroke={style.red} strokeWidth="1.5"/>
      <text x="180" y="135" textAnchor="middle" fill={style.red} fontSize="9">p⁺</text>
      {/* Orbits */}
      <circle cx="180" cy="130" r="40" fill="none" stroke={style.dim} strokeWidth="1" strokeDasharray="4,3"/>
      <circle cx="180" cy="130" r="75" fill="none" stroke={style.dim} strokeWidth="1" strokeDasharray="4,3"/>
      <circle cx="180" cy="130" r="110" fill="none" stroke={style.dim} strokeWidth="0.7" strokeDasharray="4,3"/>
      {/* Orbit labels */}
      <text x="225" y="95" fill={style.dim} fontSize="10">n=1</text>
      <text x="240" y="63" fill={style.dim} fontSize="10">n=2</text>
      <text x="270" y="35" fill={style.dim} fontSize="10">n=3</text>
      {/* Electron on n=1 */}
      <circle cx="220" cy="130" r="5" fill={style.blue}/>
      <text x="228" y="128" fill={style.blue} fontSize="9">e⁻</text>
      {/* Transition arrow n=3→n=2 */}
      <defs>
        <marker id="arrT" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto">
          <polygon points="0 0, 7 2.5, 0 5" fill={style.yellow}/>
        </marker>
      </defs>
      <line x1="180" y1="55" x2="180" y2="90" stroke={style.yellow} strokeWidth="2" markerEnd="url(#arrT)"/>
      <text x="130" y="72" fill={style.yellow} fontSize="10">Hα光子</text>
      <text x="128" y="83" fill={style.yellow} fontSize="10">656 nm</text>
      {/* Energy level lines */}
      <line x1="20" y1="90" x2="60" y2="90" stroke={style.dim} strokeWidth="1.5"/>
      <line x1="20" y1="55" x2="60" y2="55" stroke={style.dim} strokeWidth="1.5"/>
      <line x1="20" y1="118" x2="60" y2="118" stroke={style.dim} strokeWidth="1.5"/>
      <text x="8" y="94" fill={style.dim} fontSize="9">n=2</text>
      <text x="8" y="59" fill={style.dim} fontSize="9">n=3</text>
      <text x="8" y="122" fill={style.dim} fontSize="9">n=1</text>
      <line x1="20" y1="90" x2="20" y2="55" stroke={style.yellow} strokeWidth="1.5" markerEnd="url(#arrT)"/>
      {/* r_n labels */}
      <line x1="180" y1="130" x2="220" y2="130" stroke={style.dim} strokeWidth="1" strokeDasharray="2,2"/>
      <text x="200" y="142" fill={style.dim} fontSize="9">a₀</text>
      {/* Title */}
      <text x="180" y="230" textAnchor="middle" fill={style.dim} fontSize="10">ボーア模型（水素原子）n=1,2,3 軌道</text>
    </svg>
  );
}

/* ── 超難度問題ダイアグラム ── */

function Mechanics015() {
  return (
    <svg {...svgProps} viewBox="0 0 420 240">
      <defs>
        <marker id="arrHm" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto">
          <polygon points="0 0, 7 2.5, 0 5" fill={style.yellow}/>
        </marker>
      </defs>
      {/* Earth */}
      <circle cx="210" cy="120" r="28" fill="#1e3a5f" stroke={style.blue} strokeWidth="1.5"/>
      <text x="210" y="124" textAnchor="middle" fill={style.blue} fontSize="9">地球</text>
      {/* Inner circular orbit r₁ */}
      <circle cx="210" cy="120" r="55" fill="none" stroke={style.green} strokeWidth="1.5" strokeDasharray="4,3"/>
      <text x="210" y="55" textAnchor="middle" fill={style.green} fontSize="9">r₁（LEO）</text>
      {/* Outer circular orbit r₂ */}
      <circle cx="210" cy="120" r="110" fill="none" stroke={style.orange} strokeWidth="1.5" strokeDasharray="4,3"/>
      <text x="210" y="5" textAnchor="middle" fill={style.orange} fontSize="9">r₂（GEO）</text>
      {/* Hohmann transfer ellipse */}
      <ellipse cx="182" cy="120" rx="137" ry="82" fill="none" stroke={style.yellow} strokeWidth="2"/>
      <text x="20" y="122" fill={style.yellow} fontSize="9">ホーマン楕円</text>
      {/* Satellite at periapsis */}
      <circle cx="265" cy="120" r="6" fill={style.green}/>
      <line x1="265" y1="120" x2="265" y2="85" stroke={style.green} strokeWidth="1.5" markerEnd="url(#arrHm)"/>
      <text x="272" y="100" fill={style.green} fontSize="8">Δv₁</text>
      {/* Satellite at apoapsis */}
      <circle cx="45" cy="120" r="6" fill={style.orange}/>
      <line x1="45" y1="120" x2="45" y2="90" stroke={style.orange} strokeWidth="1.5" markerEnd="url(#arrHm)"/>
      <text x="18" y="105" fill={style.orange} fontSize="8">Δv₂</text>
      {/* Labels */}
      <text x="210" y="230" textAnchor="middle" fill={style.dim} fontSize="9">Ω = Mgl/(I₃ω₃)  →  2点噴射で最小Δv軌道遷移</text>
    </svg>
  );
}

function Mechanics016() {
  return (
    <svg {...svgProps} viewBox="0 0 340 240">
      <defs>
        <marker id="arrPrec" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto">
          <polygon points="0 0, 7 2.5, 0 5" fill={style.orange}/>
        </marker>
        <marker id="arrL" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto">
          <polygon points="0 0, 7 2.5, 0 5" fill={style.blue}/>
        </marker>
      </defs>
      {/* Pivot point */}
      <circle cx="170" cy="30" r="6" fill={style.dim}/>
      {/* Vertical axis */}
      <line x1="170" y1="0" x2="170" y2="220" stroke={style.dim} strokeWidth="1" strokeDasharray="4,3"/>
      <text x="178" y="15" fill={style.dim} fontSize="9">鉛直軸</text>
      {/* Spin axis (tilted) */}
      <line x1="170" y1="30" x2="255" y2="160" stroke={style.yellow} strokeWidth="3"/>
      {/* Cone of precession */}
      <ellipse cx="170" cy="160" rx="85" ry="22" fill="none" stroke={style.orange} strokeWidth="1.5" strokeDasharray="4,2"/>
      {/* Top (cone shape at bottom of axis) */}
      <circle cx="255" cy="160" r="12" fill="#1e3a5f" stroke={style.blue} strokeWidth="1.5"/>
      {/* L arrow along spin axis */}
      <line x1="200" y1="75" x2="240" y2="140" stroke={style.blue} strokeWidth="2" markerEnd="url(#arrL)"/>
      <text x="244" y="135" fill={style.blue} fontSize="9">L</text>
      {/* Precession arrow */}
      <line x1="255" y1="138" x2="230" y2="138" stroke={style.orange} strokeWidth="1.5" markerEnd="url(#arrPrec)"/>
      <text x="225" y="132" fill={style.orange} fontSize="8">Ω</text>
      {/* Torque arrow */}
      <line x1="255" y1="160" x2="200" y2="160" stroke={style.red} strokeWidth="1.5" markerEnd="url(#arrPrec)"/>
      <text x="215" y="175" fill={style.red} fontSize="8">N=Mgl sinθ</text>
      {/* Gravity */}
      <line x1="255" y1="160" x2="255" y2="200" stroke={style.red} strokeWidth="1.5" markerEnd="url(#arrPrec)"/>
      <text x="262" y="188" fill={style.red} fontSize="8">Mg</text>
      {/* Angle θ */}
      <path d="M 170,80 A 50,50 0 0,1 210,95" fill="none" stroke={style.yellow} strokeWidth="1.5"/>
      <text x="195" y="78" fill={style.yellow} fontSize="9">θ</text>
      {/* Formula */}
      <text x="50" y="225" fill={style.dim} fontSize="9">歳差: Ω = Mgl/(I₃ω₃)</text>
    </svg>
  );
}

function Electro009() {
  return (
    <svg {...svgProps} viewBox="0 0 400 200">
      <defs>
        <marker id="arrImp" markerWidth="6" markerHeight="5" refX="6" refY="2.5" orient="auto">
          <polygon points="0 0, 6 2.5, 0 5" fill={style.yellow}/>
        </marker>
      </defs>
      {/* Source */}
      <rect x="20" y="70" width="70" height="60" rx="6" fill="#0f172a" stroke={style.dim} strokeWidth="1.5"/>
      <text x="55" y="97" textAnchor="middle" fill={style.dim} fontSize="9">電源</text>
      <text x="55" y="110" textAnchor="middle" fill={style.yellow} fontSize="8">Z_s = R_s+jX_s</text>
      {/* Wire */}
      <line x1="90" y1="100" x2="150" y2="100" stroke={style.dim} strokeWidth="2"/>
      {/* Transformer */}
      <rect x="150" y="65" width="100" height="70" rx="4" fill="#0f172a" stroke={style.blue} strokeWidth="1.5"/>
      <text x="200" y="93" textAnchor="middle" fill={style.blue} fontSize="9">変圧器</text>
      <text x="200" y="106" textAnchor="middle" fill={style.dim} fontSize="8">N₁:N₂=√(R_s/R_L)</text>
      {/* Wire */}
      <line x1="250" y1="100" x2="310" y2="100" stroke={style.dim} strokeWidth="2"/>
      {/* Load */}
      <rect x="310" y="70" width="70" height="60" rx="6" fill="#1a3324" stroke={style.green} strokeWidth="1.5"/>
      <text x="345" y="97" textAnchor="middle" fill={style.green} fontSize="9">負荷</text>
      <text x="345" y="110" textAnchor="middle" fill={style.green} fontSize="8">Z_L = R_L+jX_L</text>
      {/* Maximum power condition */}
      <text x="200" y="158" textAnchor="middle" fill={style.yellow} fontSize="9">整合条件: Z_L = Z_s*</text>
      <text x="200" y="172" textAnchor="middle" fill={style.dim} fontSize="8">最大電力: P_max = V_s²/(4R_s), η=50%</text>
      {/* Power graph concept */}
      <rect x="20" y="20" width="360" height="30" rx="4" fill="#111827" stroke={style.dim} strokeWidth="1" opacity="0.5"/>
      <text x="200" y="38" textAnchor="middle" fill={style.dim} fontSize="8">{"P_max  R_L=R_s で最大 η=50%  R_L>>R_s: η→100% だが P→0"}</text>
    </svg>
  );
}

function Electro010() {
  return (
    <svg {...svgProps} viewBox="0 0 360 220">
      <defs>
        <marker id="arrEddy" markerWidth="6" markerHeight="5" refX="6" refY="2.5" orient="auto">
          <polygon points="0 0, 6 2.5, 0 5" fill={style.red}/>
        </marker>
      </defs>
      {/* Magnetic field region (horizontal B) */}
      <rect x="30" y="60" width="300" height="130" rx="4" fill="#0f1a2e" stroke={style.blue} strokeWidth="1.5" opacity="0.6"/>
      {/* B field arrows (horizontal, into/out of page) */}
      {[[70,90],[130,90],[190,90],[250,90],[310,90]].map(([x,y],i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="7" fill="none" stroke={style.orange} strokeWidth="1"/>
          <circle cx={x} cy={y} r="2" fill={style.orange}/>
        </g>
      ))}
      <text x="190" y="55" textAnchor="middle" fill={style.orange} fontSize="9">B（手前方向）</text>
      {/* Falling conductor plate */}
      <rect x="130" y="100" width="100" height="60" rx="3" fill="#1e3a5f" stroke={style.blue} strokeWidth="2"/>
      <text x="180" y="130" textAnchor="middle" fill={style.blue} fontSize="9">導体板</text>
      <text x="180" y="143" textAnchor="middle" fill={style.dim} fontSize="8">ρ_e, ρ_m</text>
      {/* Velocity arrow */}
      <line x1="180" y1="165" x2="180" y2="200" stroke={style.yellow} strokeWidth="2" markerEnd="url(#arrEddy)"/>
      <text x="188" y="190" fill={style.yellow} fontSize="9">v</text>
      {/* Eddy current loops */}
      <ellipse cx="180" cy="128" rx="30" ry="12" fill="none" stroke={style.green} strokeWidth="1.5" strokeDasharray="3,2"/>
      <line x1="208" y1="122" x2="215" y2="115" stroke={style.green} strokeWidth="1.5" markerEnd="url(#arrEddy)"/>
      <text x="218" y="113" fill={style.green} fontSize="8">渦電流</text>
      {/* Braking force */}
      <line x1="180" y1="100" x2="180" y2="75" stroke={style.red} strokeWidth="2" markerEnd="url(#arrEddy)"/>
      <text x="188" y="88" fill={style.red} fontSize="8">F_brake∝v</text>
      {/* Formula */}
      <text x="190" y="215" textAnchor="middle" fill={style.dim} fontSize="8">v_∞ = ρ_m ρ_e g h²/(B²w)、F = B²w²d v/(ρ_e h)</text>
    </svg>
  );
}

function Thermo005() {
  return (
    <svg {...svgProps} viewBox="0 0 380 240">
      {/* Axes */}
      <line x1="50" y1="210" x2="350" y2="210" stroke={style.dim} strokeWidth="1.5"/>
      <line x1="50" y1="210" x2="50" y2="20" stroke={style.dim} strokeWidth="1.5"/>
      <text x="200" y="228" textAnchor="middle" fill={style.dim} fontSize="11">V</text>
      <text x="30" y="115" fill={style.dim} fontSize="11">P</text>
      {/* T > Tc (single phase) */}
      <path d="M 70,40 Q 130,70 200,110 Q 270,150 330,180" fill="none" stroke={style.dim} strokeWidth="1.5" strokeDasharray="4,2"/>
      <text x="338" y="178" fill={style.dim} fontSize="8">{"T>T_c"}</text>
      {/* T = Tc (critical) */}
      <path d="M 70,55 Q 145,88 200,130 Q 255,165 330,190" fill="none" stroke={style.yellow} strokeWidth="2"/>
      <text x="338" y="192" fill={style.yellow} fontSize="8">T=T_c</text>
      {/* T < Tc with van der Waals loop */}
      <path d="M 70,75 Q 120,95 150,120 Q 165,138 160,155 Q 155,172 170,178 Q 200,185 260,195 Q 295,200 330,205" fill="none" stroke={style.blue} strokeWidth="2"/>
      <text x="338" y="208" fill={style.blue} fontSize="8">{"T<T_c"}</text>
      {/* Maxwell construction (horizontal line) */}
      <line x1="98" y1="158" x2="245" y2="158" stroke={style.orange} strokeWidth="1.5" strokeDasharray="5,2"/>
      <text x="100" y="152" fill={style.orange} fontSize="8">P_sat（等面積則）</text>
      {/* Critical point */}
      <circle cx="200" cy="130" r="6" fill={style.yellow}/>
      <text x="208" y="126" fill={style.yellow} fontSize="9">臨界点</text>
      <text x="200" y="144" textAnchor="middle" fill={style.dim} fontSize="8">T_c, V_c, P_c</text>
      {/* Unstable region */}
      <path d="M 150,120 Q 160,148 160,155 Q 160,165 170,178" fill="none" stroke={style.red} strokeWidth="1.5" strokeDasharray="3,2"/>
      <text x="165" y="142" fill={style.red} fontSize="7">不安定</text>
      {/* Liquid/Gas labels */}
      <text x="80" y="175" fill={style.dim} fontSize="8">液体</text>
      <text x="265" y="185" fill={style.dim} fontSize="8">気体</text>
      {/* Title */}
      <text x="200" y="15" textAnchor="middle" fill={style.dim} fontSize="10">ファンデルワールス等温線（P-V線図）</text>
    </svg>
  );
}

function Wave007() {
  return (
    <svg {...svgProps} viewBox="0 0 400 200">
      <defs>
        <marker id="arrWv7" markerWidth="6" markerHeight="5" refX="6" refY="2.5" orient="auto">
          <polygon points="0 0, 6 2.5, 0 5" fill={style.yellow}/>
        </marker>
        <marker id="arrRfl" markerWidth="6" markerHeight="5" refX="6" refY="2.5" orient="auto">
          <polygon points="0 0, 6 2.5, 0 5" fill={style.red}/>
        </marker>
        <marker id="arrTrs" markerWidth="6" markerHeight="5" refX="6" refY="2.5" orient="auto">
          <polygon points="0 0, 6 2.5, 0 5" fill={style.green}/>
        </marker>
      </defs>
      {/* String 1 (left, lighter μ₁) */}
      <line x1="10" y1="100" x2="200" y2="100" stroke={style.dim} strokeWidth="3"/>
      <text x="100" y="125" textAnchor="middle" fill={style.dim} fontSize="9">弦1（Z₁=√Tμ₁）</text>
      {/* Junction */}
      <circle cx="200" cy="100" r="5" fill={style.yellow}/>
      <line x1="200" y1="60" x2="200" y2="160" stroke={style.yellow} strokeWidth="1" strokeDasharray="3,2"/>
      {/* String 2 (right, heavier μ₂) */}
      <line x1="200" y1="100" x2="390" y2="100" stroke={style.dim} strokeWidth="5"/>
      <text x="295" y="125" textAnchor="middle" fill={style.dim} fontSize="9">弦2（Z₂=√Tμ₂）</text>
      {/* Incident wave */}
      <path d="M 20,100 Q 55,75 90,100 Q 125,125 160,100 Q 175,88 190,100" fill="none" stroke={style.yellow} strokeWidth="2"/>
      <line x1="120" y1="100" x2="185" y2="100" stroke={style.yellow} strokeWidth="1.5" markerEnd="url(#arrWv7)"/>
      <text x="100" y="68" fill={style.yellow} fontSize="9">入射波 A₀→</text>
      {/* Reflected wave */}
      <path d="M 190,100 Q 160,75 130,100 Q 100,125 70,100" fill="none" stroke={style.red} strokeWidth="1.5" strokeDasharray="3,2"/>
      <line x1="140" y1="100" x2="80" y2="100" stroke={style.red} strokeWidth="1" markerEnd="url(#arrRfl)"/>
      <text x="80" y="148" fill={style.red} fontSize="8">反射波 r·A₀</text>
      {/* Transmitted wave */}
      <path d="M 210,100 Q 240,75 270,100 Q 300,125 330,100" fill="none" stroke={style.green} strokeWidth="2"/>
      <line x1="240" y1="100" x2="295" y2="100" stroke={style.green} strokeWidth="1.5" markerEnd="url(#arrTrs)"/>
      <text x="250" y="68" fill={style.green} fontSize="9">透過波 t·A₀→</text>
      {/* Formulas */}
      <text x="200" y="175" textAnchor="middle" fill={style.yellow} fontSize="9">r = (Z₁-Z₂)/(Z₁+Z₂)</text>
      <text x="200" y="192" textAnchor="middle" fill={style.green} fontSize="9">t = 2Z₁/(Z₁+Z₂)、R+τ=1</text>
    </svg>
  );
}

function Atomic006() {
  return (
    <svg {...svgProps} viewBox="0 0 400 220">
      {/* E-p diagram */}
      <line x1="40" y1="190" x2="280" y2="190" stroke={style.dim} strokeWidth="1.5"/>
      <line x1="40" y1="190" x2="40" y2="20" stroke={style.dim} strokeWidth="1.5"/>
      <text x="285" y="194" fill={style.dim} fontSize="10">(pc)</text>
      <text x="28" y="16" fill={style.dim} fontSize="10">E</text>
      {/* E = pc line (photon/massless) */}
      <line x1="40" y1="190" x2="250" y2="20" stroke={style.yellow} strokeWidth="1.5" strokeDasharray="4,2"/>
      <text x="255" y="18" fill={style.yellow} fontSize="8">光子 E=pc</text>
      {/* Hyperbola for massive particle: E²=(pc)²+(m₀c²)² */}
      <path d="M 40,145 Q 80,148 140,160 Q 190,170 250,185" fill="none" stroke={style.blue} strokeWidth="2.5"/>
      <text x="255" y="188" fill={style.blue} fontSize="8">粒子 E²=(pc)²+(m₀c²)²</text>
      {/* m₀c² intercept */}
      <line x1="40" y1="145" x2="55" y2="145" stroke={style.blue} strokeWidth="1"/>
      <text x="22" y="149" fill={style.blue} fontSize="8">m₀c²</text>
      {/* Specific point on hyperbola */}
      <circle cx="160" cy="162" r="5" fill={style.orange}/>
      <line x1="40" y1="190" x2="160" y2="162" stroke={style.orange} strokeWidth="1" strokeDasharray="2,2"/>
      <text x="165" y="158" fill={style.orange} fontSize="8">E=γm₀c²</text>
      {/* Right side: GZK reaction */}
      <rect x="295" y="20" width="95" height="190" rx="6" fill="#0f172a" stroke={style.dim} strokeWidth="1"/>
      <text x="342" y="38" textAnchor="middle" fill={style.dim} fontSize="8">GZK反応</text>
      <text x="342" y="52" textAnchor="middle" fill={style.blue} fontSize="8">p + γ_CMB</text>
      <line x1="342" y1="60" x2="342" y2="75" stroke={style.yellow} strokeWidth="1" markerEnd="url(#arrGZK)"/>
      <text x="342" y="90" textAnchor="middle" fill={style.orange} fontSize="8">p + π⁰</text>
      <defs>
        <marker id="arrGZK" markerWidth="5" markerHeight="4" refX="5" refY="2" orient="auto">
          <polygon points="0 0, 5 2, 0 4" fill={style.yellow}/>
        </marker>
      </defs>
      <text x="342" y="110" textAnchor="middle" fill={style.dim} fontSize="7">閾値:</text>
      <text x="342" y="122" textAnchor="middle" fill={style.red} fontSize="7">E~5×10²⁰eV</text>
      <text x="342" y="138" textAnchor="middle" fill={style.dim} fontSize="7">GZK限界</text>
      <text x="342" y="170" textAnchor="middle" fill={style.dim} fontSize="7">固有時間:</text>
      <text x="342" y="185" textAnchor="middle" fill={style.yellow} fontSize="7">10⁵ly を12秒!</text>
      {/* Formula */}
      <text x="160" y="215" textAnchor="middle" fill={style.dim} fontSize="9">E² = (pc)² + (m₀c²)²、E = γm₀c²</text>
    </svg>
  );
}

/* ── 追加ダイアグラム ── */

function Electro003() {
  return (
    <svg {...svgProps} viewBox="0 0 380 220">
      {/* Axes */}
      <line x1="40" y1="110" x2="360" y2="110" stroke={style.dim} strokeWidth="1"/>
      <line x1="40" y1="200" x2="40" y2="20" stroke={style.dim} strokeWidth="1"/>
      <text x="365" y="113" fill={style.dim} fontSize="10">x</text>
      <text x="38" y="15" fill={style.dim} fontSize="10">y</text>
      {/* E field arrows (y direction) */}
      {[80,150,220,290].map((x) => (
        <g key={x}>
          <line x1={x} y1="130" x2={x} y2="95" stroke={style.yellow} strokeWidth="1.5"
            markerEnd="url(#arrEY)"/>
          <text x={x+4} y="115" fill={style.yellow} fontSize="9">E</text>
        </g>
      ))}
      <defs>
        <marker id="arrEY" markerWidth="6" markerHeight="5" refX="6" refY="2.5" orient="auto">
          <polygon points="0 0, 6 2.5, 0 5" fill={style.yellow}/>
        </marker>
        <marker id="arrCyc" markerWidth="6" markerHeight="5" refX="6" refY="2.5" orient="auto">
          <polygon points="0 0, 6 2.5, 0 5" fill={style.green}/>
        </marker>
      </defs>
      {/* B field dots (z, out of page) */}
      {[[80,165],[150,165],[220,165],[290,165]].map(([x,y],i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="6" fill="none" stroke={style.blue} strokeWidth="1"/>
          <circle cx={x} cy={y} r="2" fill={style.blue}/>
        </g>
      ))}
      <text x="170" y="190" textAnchor="middle" fill={style.blue} fontSize="9">B（手前方向）</text>
      {/* Cycloidal path */}
      <path d="M 40,110 C 55,110 70,75 85,75 C 100,75 110,110 125,110 C 140,110 155,75 170,75 C 185,75 195,110 210,110 C 225,110 240,75 255,75 C 270,75 280,110 295,110" fill="none" stroke={style.green} strokeWidth="2.5"/>
      {/* Drift arrow */}
      <line x1="40" y1="105" x2="295" y2="105" stroke={style.orange} strokeWidth="1" strokeDasharray="5,3"/>
      <text x="168" y="100" textAnchor="middle" fill={style.orange} fontSize="9">ドリフト v = E/B</text>
      {/* Charge label */}
      <circle cx="40" cy="110" r="5" fill={style.green}/>
      <text x="28" y="108" fill={style.green} fontSize="9">q</text>
    </svg>
  );
}

function Atomic002() {
  return (
    <svg {...svgProps} viewBox="0 0 400 180">
      <defs>
        <marker id="arrDcy" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto">
          <polygon points="0 0, 7 2.5, 0 5" fill={style.yellow}/>
        </marker>
      </defs>
      {/* A box */}
      <rect x="20" y="65" width="80" height="50" rx="6" fill="#1e3a5f" stroke={style.blue} strokeWidth="1.5"/>
      <text x="60" y="87" textAnchor="middle" fill={style.blue} fontSize="12" fontWeight="bold">A</text>
      <text x="60" y="102" textAnchor="middle" fill={style.dim} fontSize="9">N_A(t)</text>
      {/* Arrow A→B */}
      <line x1="100" y1="90" x2="158" y2="90" stroke={style.yellow} strokeWidth="1.5" markerEnd="url(#arrDcy)"/>
      <text x="129" y="82" textAnchor="middle" fill={style.yellow} fontSize="9">λ_A</text>
      {/* B box */}
      <rect x="160" y="65" width="80" height="50" rx="6" fill="#1a3324" stroke={style.green} strokeWidth="1.5"/>
      <text x="200" y="87" textAnchor="middle" fill={style.green} fontSize="12" fontWeight="bold">B</text>
      <text x="200" y="102" textAnchor="middle" fill={style.dim} fontSize="9">N_B(t)</text>
      {/* Arrow B→C */}
      <line x1="240" y1="90" x2="298" y2="90" stroke={style.yellow} strokeWidth="1.5" markerEnd="url(#arrDcy)"/>
      <text x="269" y="82" textAnchor="middle" fill={style.yellow} fontSize="9">λ_B</text>
      {/* C box */}
      <rect x="300" y="65" width="80" height="50" rx="6" fill="#2d1a3a" stroke={style.orange} strokeWidth="1.5"/>
      <text x="340" y="87" textAnchor="middle" fill={style.orange} fontSize="12" fontWeight="bold">C</text>
      <text x="340" y="102" textAnchor="middle" fill={style.dim} fontSize="9">安定</text>
      {/* dN/dt equations */}
      <text x="200" y="145" textAnchor="middle" fill={style.dim} fontSize="9">dN_B/dt = λ_A·N_A − λ_B·N_B</text>
      <text x="200" y="158" textAnchor="middle" fill={style.dim} fontSize="9">永続平衡: λ_A·N_A = λ_B·N_B</text>
      {/* Decay particle */}
      <text x="120" y="75" fill={style.orange} fontSize="9">α/β/γ</text>
      <text x="260" y="75" fill={style.orange} fontSize="9">α/β/γ</text>
    </svg>
  );
}

function Mechanics006() {
  return (
    <svg {...svgProps} viewBox="0 0 380 200">
      <defs>
        <marker id="arrRkt" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto">
          <polygon points="0 0, 7 2.5, 0 5" fill={style.yellow}/>
        </marker>
        <marker id="arrExh" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto">
          <polygon points="0 0, 7 2.5, 0 5" fill={style.orange}/>
        </marker>
      </defs>
      {/* Rocket body */}
      <rect x="170" y="75" width="120" height="60" rx="8" fill="#1e3a5f" stroke={style.blue} strokeWidth="2"/>
      {/* Nose cone */}
      <polygon points="290,75 290,135 330,105" fill="#1e3a5f" stroke={style.blue} strokeWidth="2"/>
      {/* Nozzle */}
      <polygon points="170,90 170,120 145,115 145,95" fill="#374151" stroke={style.dim} strokeWidth="1"/>
      {/* Exhaust plume */}
      <ellipse cx="115" cy="105" rx="35" ry="18" fill="#3b1a00" stroke={style.orange} strokeWidth="1" opacity="0.8"/>
      <text x="115" y="109" textAnchor="middle" fill={style.orange} fontSize="9">噴射質量 dm</text>
      {/* Velocity arrow */}
      <line x1="295" y1="105" x2="360" y2="105" stroke={style.yellow} strokeWidth="2" markerEnd="url(#arrRkt)"/>
      <text x="320" y="98" fill={style.yellow} fontSize="10">v</text>
      {/* Exhaust velocity */}
      <line x1="140" y1="105" x2="75" y2="105" stroke={style.orange} strokeWidth="2" markerEnd="url(#arrExh)"/>
      <text x="88" y="98" fill={style.orange} fontSize="10">u(相対)</text>
      {/* Mass labels */}
      <text x="230" y="108" textAnchor="middle" fill={style.blue} fontSize="11">m(t)</text>
      {/* Equation */}
      <text x="190" y="175" textAnchor="middle" fill={style.dim} fontSize="10">m dv = −u dm  →  v = u ln(M/m₀)</text>
    </svg>
  );
}

function Electro005() {
  return (
    <svg {...svgProps} viewBox="0 0 380 220">
      {/* Solenoid - side view */}
      {/* Core rect */}
      <rect x="80" y="80" width="220" height="60" rx="4" fill="#0f1a2e" stroke={style.dim} strokeWidth="1"/>
      {/* Coil turns */}
      {Array.from({length:11}).map((_,i) => (
        <g key={i}>
          <ellipse cx={100+i*20} cy={80} rx="8" ry="12" fill="none" stroke={style.blue} strokeWidth="1.5"/>
          <ellipse cx={100+i*20} cy={140} rx="8" ry="12" fill="none" stroke={style.blue} strokeWidth="1.5"/>
        </g>
      ))}
      {/* B field arrows inside */}
      {[130,170,210,250].map((x) => (
        <g key={x}>
          <line x1={x} y1="110" x2={x+25} y2="110" stroke={style.orange} strokeWidth="1.5"
            markerEnd="url(#arrSol)"/>
        </g>
      ))}
      <defs>
        <marker id="arrSol" markerWidth="6" markerHeight="5" refX="6" refY="2.5" orient="auto">
          <polygon points="0 0, 6 2.5, 0 5" fill={style.orange}/>
        </marker>
      </defs>
      <text x="190" y="128" textAnchor="middle" fill={style.orange} fontSize="10">B = μ₀nI</text>
      {/* Length label */}
      <line x1="80" y1="165" x2="300" y2="165" stroke={style.dim} strokeWidth="1"/>
      <text x="190" y="178" textAnchor="middle" fill={style.dim} fontSize="10">l</text>
      {/* n label */}
      <text x="190" y="60" textAnchor="middle" fill={style.dim} fontSize="10">n 巻き/m</text>
      {/* Current arrows */}
      <text x="68" y="85" fill={style.yellow} fontSize="9">I</text>
      <text x="68" y="145" fill={style.yellow} fontSize="9">I</text>
      {/* Energy */}
      <text x="190" y="200" textAnchor="middle" fill={style.dim} fontSize="10">U = ½LI²、u_B = B²/(2μ₀)</text>
    </svg>
  );
}

function Wave003() {
  return (
    <svg {...svgProps} viewBox="0 0 400 200">
      {/* String endpoints (fixed walls) */}
      <rect x="10" y="60" width="12" height="80" fill="#374151" stroke={style.dim} strokeWidth="1"/>
      <rect x="378" y="60" width="12" height="80" fill="#374151" stroke={style.dim} strokeWidth="1"/>
      {/* n=1 fundamental */}
      <text x="25" y="35" fill={style.dim} fontSize="10">n=1 (基本)</text>
      <path d="M 22,100 Q 100,55 200,100 Q 300,145 378,100" fill="none" stroke={style.blue} strokeWidth="2"/>
      <path d="M 22,100 Q 100,145 200,100 Q 300,55 378,100" fill="none" stroke={style.blue} strokeWidth="2" opacity="0.4"/>
      {/* n=2 label */}
      <text x="25" y="180" fill={style.dim} fontSize="10">n=2 (2倍音)</text>
      {/* For n=2, show two half-wavelengths */}
      <path d="M 22,162 Q 100,130 200,162 Q 300,194 378,162" fill="none" stroke={style.green} strokeWidth="2"/>
      <path d="M 22,162 Q 100,194 200,162 Q 300,130 378,162" fill="none" stroke={style.green} strokeWidth="2" opacity="0.4"/>
      {/* Nodes and antinodes labels */}
      <circle cx="22" cy="100" r="4" fill={style.dim}/>
      <circle cx="378" cy="100" r="4" fill={style.dim}/>
      <circle cx="200" cy="100" r="6" fill={style.yellow}/>
      <text x="200" y="90" textAnchor="middle" fill={style.yellow} fontSize="9">腹</text>
      <text x="22" y="117" textAnchor="middle" fill={style.dim} fontSize="9">節</text>
      <text x="378" y="117" textAnchor="middle" fill={style.dim} fontSize="9">節</text>
      {/* λ label */}
      <line x1="22" y1="50" x2="378" y2="50" stroke={style.dim} strokeWidth="1" strokeDasharray="3,2"/>
      <text x="200" y="47" textAnchor="middle" fill={style.dim} fontSize="9">λ₁ = 2L</text>
    </svg>
  );
}

function Wave004() {
  return (
    <svg {...svgProps} viewBox="0 0 360 220">
      {/* Interface line */}
      <line x1="20" y1="130" x2="340" y2="130" stroke={style.blue} strokeWidth="2" strokeDasharray="6,3"/>
      <text x="350" y="134" fill={style.blue} fontSize="9">界面</text>
      {/* Upper medium */}
      <text x="40" y="50" fill={style.dim} fontSize="10">n₁（密）</text>
      {/* Lower medium */}
      <text x="40" y="180" fill={style.dim} fontSize="10">n₂（疎）</text>
      <defs>
        <marker id="arrWv" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto">
          <polygon points="0 0, 7 2.5, 0 5" fill={style.yellow}/>
        </marker>
        <marker id="arrGn" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto">
          <polygon points="0 0, 7 2.5, 0 5" fill={style.green}/>
        </marker>
        <marker id="arrRd" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto">
          <polygon points="0 0, 7 2.5, 0 5" fill={style.red}/>
        </marker>
      </defs>
      {/* Normal line */}
      <line x1="180" y1="40" x2="180" y2="200" stroke={style.dim} strokeWidth="1" strokeDasharray="4,3"/>
      {/* Incident ray */}
      <line x1="80" y1="50" x2="180" y2="130" stroke={style.yellow} strokeWidth="2" markerEnd="url(#arrWv)"/>
      <text x="90" y="78" fill={style.yellow} fontSize="10">入射 θ₁</text>
      {/* Angle θ₁ */}
      <path d="M 180,90 A 40,40 0 0,0 155,110" fill="none" stroke={style.yellow} strokeWidth="1"/>
      {/* Refracted ray (nearly parallel at critical) */}
      <line x1="180" y1="130" x2="335" y2="135" stroke={style.green} strokeWidth="2" markerEnd="url(#arrGn)"/>
      <text x="260" y="148" fill={style.green} fontSize="10">屈折 θ₂→90°</text>
      {/* Reflected ray (total internal reflection) */}
      <line x1="180" y1="130" x2="280" y2="50" stroke={style.red} strokeWidth="2" markerEnd="url(#arrRd)"/>
      <text x="242" y="72" fill={style.red} fontSize="9">全反射</text>
      {/* Critical angle label */}
      <path d="M 180,90 A 40,40 0 0,1 215,110" fill="none" stroke={style.orange} strokeWidth="1"/>
      <text x="215" y="100" fill={style.orange} fontSize="9">θ_c</text>
      {/* Formula */}
      <text x="180" y="215" textAnchor="middle" fill={style.dim} fontSize="10">sin θ_c = n₂/n₁</text>
    </svg>
  );
}

function Thermo002() {
  return (
    <svg {...svgProps} viewBox="0 0 360 240">
      {/* Axes */}
      <line x1="50" y1="210" x2="320" y2="210" stroke={style.dim} strokeWidth="1.5"/>
      <line x1="50" y1="210" x2="50" y2="20" stroke={style.dim} strokeWidth="1.5"/>
      <text x="200" y="228" textAnchor="middle" fill={style.dim} fontSize="12">V</text>
      <text x="30" y="115" fill={style.dim} fontSize="12">P</text>
      {/* Carnot cycle: 1→2 isothermal(TH), 2→3 adiabatic, 3→4 isothermal(TL), 4→1 adiabatic */}
      {/* 1(90,60) 2(270,95) 3(270,175) 4(90,130) */}
      {/* 1→2 isothermal expansion (TH, top curve) */}
      <path d="M 90,60 Q 180,72 270,95" fill="none" stroke={style.red} strokeWidth="2"/>
      <text x="180" y="62" textAnchor="middle" fill={style.red} fontSize="9">等温膨張 T_H</text>
      {/* 2→3 adiabatic expansion */}
      <path d="M 270,95 Q 275,140 270,175" fill="none" stroke={style.blue} strokeWidth="2"/>
      <text x="290" y="138" fill={style.blue} fontSize="9">断熱</text>
      {/* 3→4 isothermal compression (TL, bottom curve) */}
      <path d="M 270,175 Q 180,158 90,130" fill="none" stroke={style.orange} strokeWidth="2"/>
      <text x="180" y="185" textAnchor="middle" fill={style.orange} fontSize="9">等温圧縮 T_L</text>
      {/* 4→1 adiabatic compression */}
      <path d="M 90,130 Q 84,95 90,60" fill="none" stroke={style.blue} strokeWidth="2"/>
      {/* State labels */}
      <circle cx="90" cy="60" r="4" fill={style.yellow}/>
      <text x="75" y="58" fill={style.yellow} fontSize="10">①</text>
      <circle cx="270" cy="95" r="4" fill={style.yellow}/>
      <text x="276" y="93" fill={style.yellow} fontSize="10">②</text>
      <circle cx="270" cy="175" r="4" fill={style.yellow}/>
      <text x="276" y="178" fill={style.yellow} fontSize="10">③</text>
      <circle cx="90" cy="130" r="4" fill={style.yellow}/>
      <text x="62" y="133" fill={style.yellow} fontSize="10">④</text>
      {/* Efficiency label */}
      <text x="185" y="250" textAnchor="middle" fill={style.dim} fontSize="9">カルノー効率: η = 1 − T_L/T_H</text>
    </svg>
  );
}

function Mechanics011() {
  return (
    <svg {...svgProps} viewBox="0 0 300 240">
      {/* Pivot */}
      <rect x="130" y="20" width="40" height="10" rx="3" fill="#374151" stroke={style.dim} strokeWidth="1"/>
      <circle cx="150" cy="25" r="4" fill={style.dim}/>
      {/* String */}
      <line x1="150" y1="25" x2="210" y2="170" stroke={style.dim} strokeWidth="2"/>
      {/* Vertical dashed */}
      <line x1="150" y1="25" x2="150" y2="190" stroke={style.dim} strokeWidth="1" strokeDasharray="4,3"/>
      {/* Bob */}
      <circle cx="210" cy="170" r="14" fill="#1e3a5f" stroke={style.blue} strokeWidth="2"/>
      <text x="210" y="174" textAnchor="middle" fill={style.blue} fontSize="10">m</text>
      {/* Angle θ */}
      <path d="M 150,75 A 50,50 0 0,1 175,100" fill="none" stroke={style.yellow} strokeWidth="1.5"/>
      <text x="168" y="82" fill={style.yellow} fontSize="11">θ₀</text>
      {/* Length l */}
      <text x="183" y="95" fill={style.dim} fontSize="10">l</text>
      {/* Forces on bob */}
      <defs>
        <marker id="arrPend" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto">
          <polygon points="0 0, 7 2.5, 0 5" fill={style.green}/>
        </marker>
        <marker id="arrPg" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto">
          <polygon points="0 0, 7 2.5, 0 5" fill={style.red}/>
        </marker>
      </defs>
      {/* Tension */}
      <line x1="200" y1="162" x2="172" y2="135" stroke={style.green} strokeWidth="1.5" markerEnd="url(#arrPend)"/>
      <text x="162" y="130" fill={style.green} fontSize="9">T</text>
      {/* Gravity */}
      <line x1="210" y1="184" x2="210" y2="210" stroke={style.red} strokeWidth="1.5" markerEnd="url(#arrPg)"/>
      <text x="218" y="202" fill={style.red} fontSize="9">mg</text>
      {/* Period label */}
      <text x="60" y="220" fill={style.dim} fontSize="10">T₀ = 2π√(l/g)</text>
    </svg>
  );
}

function Wave005() {
  return (
    <svg {...svgProps} viewBox="0 0 400 220">
      {/* Open pipe (top) */}
      <rect x="30" y="30" width="160" height="60" rx="0" fill="none" stroke={style.dim} strokeWidth="2"/>
      <text x="110" y="20" textAnchor="middle" fill={style.dim} fontSize="10">開管（両端開放）</text>
      {/* Standing wave in open pipe */}
      <path d="M 30,60 Q 110,35 190,60 Q 110,85 30,60" fill="none" stroke={style.blue} strokeWidth="2"/>
      <text x="110" y="105" textAnchor="middle" fill={style.dim} fontSize="9">f₁ = v/(2L)</text>
      {/* Antinodes at both ends */}
      <circle cx="30" cy="60" r="4" fill={style.yellow}/>
      <circle cx="190" cy="60" r="4" fill={style.yellow}/>
      <text x="18" y="58" fill={style.yellow} fontSize="8">腹</text>
      <text x="195" y="58" fill={style.yellow} fontSize="8">腹</text>
      {/* Closed pipe (bottom) */}
      <rect x="30" y="135" width="10" height="60" fill="#374151" stroke={style.dim} strokeWidth="1"/>
      <rect x="30" y="135" width="160" height="60" rx="0" fill="none" stroke={style.dim} strokeWidth="2"/>
      <text x="110" y="128" textAnchor="middle" fill={style.dim} fontSize="10">閉管（片端閉鎖）</text>
      {/* Standing wave in closed pipe */}
      <path d="M 30,165 Q 110,140 190,165" fill="none" stroke={style.green} strokeWidth="2"/>
      <path d="M 30,165 Q 110,190 190,165" fill="none" stroke={style.green} strokeWidth="2" opacity="0.4"/>
      <text x="110" y="210" textAnchor="middle" fill={style.dim} fontSize="9">f₁ = v/(4L)（奇数倍音のみ）</text>
      {/* Node at closed end, antinode at open */}
      <circle cx="30" cy="165" r="4" fill={style.dim}/>
      <circle cx="190" cy="165" r="4" fill={style.yellow}/>
      <text x="18" y="163" fill={style.dim} fontSize="8">節</text>
      <text x="195" y="163" fill={style.yellow} fontSize="8">腹</text>
      {/* Length label */}
      <line x1="30" y1="120" x2="190" y2="120" stroke={style.dim} strokeWidth="1"/>
      <text x="110" y="117" textAnchor="middle" fill={style.dim} fontSize="8">L</text>
    </svg>
  );
}

function Wave006() {
  return (
    <svg {...svgProps} viewBox="0 0 380 200">
      <defs>
        <marker id="arrLns" markerWidth="6" markerHeight="5" refX="6" refY="2.5" orient="auto">
          <polygon points="0 0, 6 2.5, 0 5" fill={style.yellow}/>
        </marker>
      </defs>
      {/* Optical axis */}
      <line x1="10" y1="100" x2="370" y2="100" stroke={style.dim} strokeWidth="1" strokeDasharray="4,3"/>
      {/* Lens */}
      <ellipse cx="190" cy="100" rx="8" ry="60" fill="#0f2040" stroke={style.blue} strokeWidth="2"/>
      <text x="190" y="185" textAnchor="middle" fill={style.blue} fontSize="9">凸レンズ f</text>
      {/* Object */}
      <line x1="80" y1="100" x2="80" y2="55" stroke={style.yellow} strokeWidth="2.5" markerEnd="url(#arrLns)"/>
      <text x="68" y="53" fill={style.yellow} fontSize="9">物体</text>
      <text x="68" y="115" fill={style.dim} fontSize="9">u</text>
      {/* Ray 1: parallel to axis → through f' */}
      <line x1="80" y1="55" x2="190" y2="55" stroke={style.green} strokeWidth="1" opacity="0.7"/>
      <line x1="190" y1="55" x2="310" y2="145" stroke={style.green} strokeWidth="1" opacity="0.7"/>
      {/* Ray 2: through center */}
      <line x1="80" y1="55" x2="310" y2="145" stroke={style.orange} strokeWidth="1" opacity="0.7" strokeDasharray="5,2"/>
      {/* Ray 3: through f → parallel */}
      <line x1="80" y1="55" x2="190" y2="78" stroke={style.red} strokeWidth="1" opacity="0.6"/>
      <line x1="190" y1="78" x2="310" y2="78" stroke={style.red} strokeWidth="1" opacity="0.6"/>
      {/* Image */}
      <line x1="310" y1="100" x2="310" y2="145" stroke={style.yellow} strokeWidth="2" strokeDasharray="3,2"/>
      <text x="322" y="148" fill={style.yellow} fontSize="9">像</text>
      <text x="310" y="115" fill={style.dim} fontSize="9">v</text>
      {/* f labels */}
      <circle cx="250" cy="100" r="3" fill={style.dim}/>
      <text x="250" y="113" textAnchor="middle" fill={style.dim} fontSize="8">f'</text>
      <circle cx="130" cy="100" r="3" fill={style.dim}/>
      <text x="130" y="113" textAnchor="middle" fill={style.dim} fontSize="8">f</text>
      {/* Formula */}
      <text x="190" y="200" textAnchor="middle" fill={style.dim} fontSize="9">1/v − 1/u = 1/f（レンズ方程式）</text>
    </svg>
  );
}

function Electro007() {
  return (
    <svg {...svgProps} viewBox="0 0 400 200">
      <defs>
        <marker id="arrEM" markerWidth="6" markerHeight="5" refX="6" refY="2.5" orient="auto">
          <polygon points="0 0, 6 2.5, 0 5" fill={style.dim}/>
        </marker>
      </defs>
      {/* Propagation x-axis */}
      <line x1="20" y1="100" x2="380" y2="100" stroke={style.dim} strokeWidth="1.5" markerEnd="url(#arrEM)"/>
      <text x="385" y="104" fill={style.dim} fontSize="11">x</text>
      {/* E field wave (y-direction, blue) */}
      <path d="M 30,100 Q 65,55 100,100 Q 135,145 170,100 Q 205,55 240,100 Q 275,145 310,100 Q 345,55 370,100"
        fill="none" stroke={style.blue} strokeWidth="2.5"/>
      <text x="25" y="48" fill={style.blue} fontSize="11">E（y方向）</text>
      {/* B field wave (z-direction, orange, phase-shifted looks like rotation) */}
      {/* We draw it with arrows to suggest z-direction */}
      {[60,140,220,300].map((x,i) => (
        <g key={x}>
          <line x1={x} y1="100" x2={x} y2={i%2===0 ? 130 : 70}
            stroke={style.orange} strokeWidth="1.5" markerEnd="url(#arrEM)"/>
        </g>
      ))}
      {/* Corrected B arrows */}
      {[60,220].map((x) => (
        <line key={x} x1={x} y1="100" x2={x} y2="130" stroke={style.orange} strokeWidth="2"/>
      ))}
      {[140,300].map((x) => (
        <line key={x} x1={x} y1="100" x2={x} y2="70" stroke={style.orange} strokeWidth="2"/>
      ))}
      <text x="25" y="165" fill={style.orange} fontSize="11">B（z方向）</text>
      {/* Poynting vector arrow */}
      <line x1="30" y1="100" x2="80" y2="100" stroke={style.yellow} strokeWidth="3">
        <marker id="arrS" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto">
          <polygon points="0 0, 7 2.5, 0 5" fill={style.yellow}/>
        </marker>
      </line>
      <text x="200" y="195" textAnchor="middle" fill={style.dim} fontSize="9">S = E×B/μ₀（ポインティング）、c = 3×10⁸ m/s</text>
      {/* Wavelength bracket */}
      <line x1="30" y1="80" x2="170" y2="80" stroke={style.dim} strokeWidth="1"/>
      <text x="100" y="75" textAnchor="middle" fill={style.dim} fontSize="9">λ</text>
    </svg>
  );
}

function Thermo004() {
  return (
    <svg {...svgProps} viewBox="0 0 380 220">
      {/* Axes */}
      <line x1="40" y1="190" x2="360" y2="190" stroke={style.dim} strokeWidth="1.5"/>
      <line x1="40" y1="190" x2="40" y2="20" stroke={style.dim} strokeWidth="1.5"/>
      <text x="365" y="193" fill={style.dim} fontSize="11">v</text>
      <text x="28" y="18" fill={style.dim} fontSize="11">f(v)</text>
      {/* Maxwell distribution curve */}
      <path d="M 40,190 Q 60,185 90,150 Q 120,110 155,80 Q 175,65 200,68 Q 230,73 260,100 Q 290,130 320,165 Q 345,185 360,190"
        fill="none" stroke={style.blue} strokeWidth="3"/>
      {/* Fill under curve */}
      <path d="M 40,190 Q 60,185 90,150 Q 120,110 155,80 Q 175,65 200,68 Q 230,73 260,100 Q 290,130 320,165 Q 345,185 360,190 Z"
        fill="rgba(96,165,250,0.1)"/>
      {/* v_p, <v>, v_rms markers */}
      <line x1="195" y1="68" x2="195" y2="190" stroke={style.yellow} strokeWidth="1.5" strokeDasharray="4,2"/>
      <text x="187" y="195" fill={style.yellow} fontSize="8">v_p</text>
      <line x1="220" y1="73" x2="220" y2="190" stroke={style.green} strokeWidth="1.5" strokeDasharray="4,2"/>
      <text x="212" y="195" fill={style.green} fontSize="8">〈v〉</text>
      <line x1="245" y1="82" x2="245" y2="190" stroke={style.orange} strokeWidth="1.5" strokeDasharray="4,2"/>
      <text x="237" y="195" fill={style.orange} fontSize="8">v_rms</text>
      {/* Labels */}
      <text x="200" y="215" textAnchor="middle" fill={style.dim} fontSize="9">v_p : 〈v〉: v_rms = √2 : √(8/π) : √3</text>
      <text x="200" y="50" textAnchor="middle" fill={style.dim} fontSize="9">マクスウェル速度分布 (T = 300 K)</text>
    </svg>
  );
}

function Electro008() {
  return (
    <svg {...svgProps} viewBox="0 0 360 220">
      {/* Wire 1 (center, vertical) */}
      <line x1="120" y1="20" x2="120" y2="200" stroke={style.yellow} strokeWidth="3"/>
      <text x="108" y="18" fill={style.yellow} fontSize="10">I₁↑</text>
      {/* Circular B field around wire 1 */}
      <circle cx="120" cy="110" r="50" fill="none" stroke={style.blue} strokeWidth="1" strokeDasharray="4,3"/>
      <circle cx="120" cy="110" r="80" fill="none" stroke={style.blue} strokeWidth="1" strokeDasharray="4,3" opacity="0.5"/>
      {/* B direction arrows */}
      <line x1="170" y1="110" x2="170" y2="90" stroke={style.blue} strokeWidth="1.5">
        <marker id="arrCir" markerWidth="6" markerHeight="5" refX="6" refY="2.5" orient="auto">
          <polygon points="0 0, 6 2.5, 0 5" fill={style.blue}/>
        </marker>
      </line>
      <text x="178" y="92" fill={style.blue} fontSize="9">B₁</text>
      {/* Wire 2 (parallel, at distance d) */}
      <line x1="240" y1="20" x2="240" y2="200" stroke={style.green} strokeWidth="3"/>
      <text x="248" y="18" fill={style.green} fontSize="10">I₂↑</text>
      {/* Force arrow on wire 2 (attractive) */}
      <defs>
        <marker id="arrForce" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto">
          <polygon points="0 0, 7 2.5, 0 5" fill={style.red}/>
        </marker>
      </defs>
      <line x1="240" y1="110" x2="200" y2="110" stroke={style.red} strokeWidth="2.5" markerEnd="url(#arrForce)"/>
      <text x="210" y="106" fill={style.red} fontSize="9">F（引力）</text>
      {/* Distance d */}
      <line x1="120" y1="155" x2="240" y2="155" stroke={style.dim} strokeWidth="1"/>
      <text x="180" y="150" textAnchor="middle" fill={style.dim} fontSize="9">d</text>
      {/* B formula */}
      <text x="55" y="175" fill={style.blue} fontSize="9">B = μ₀I₁/(2πr)</text>
      {/* Force formula */}
      <text x="180" y="210" textAnchor="middle" fill={style.dim} fontSize="9">dF/dl = μ₀I₁I₂/(2πd)</text>
    </svg>
  );
}

function Mechanics013() {
  return (
    <svg {...svgProps} viewBox="0 0 380 220">
      {/* Train car */}
      <rect x="20" y="120" width="320" height="70" rx="8" fill="#1f2937" stroke={style.dim} strokeWidth="2"/>
      {/* Wheels */}
      <circle cx="80" cy="190" r="18" fill="#374151" stroke={style.dim} strokeWidth="1.5"/>
      <circle cx="280" cy="190" r="18" fill="#374151" stroke={style.dim} strokeWidth="1.5"/>
      {/* Acceleration arrow */}
      <defs>
        <marker id="arrTrn" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto">
          <polygon points="0 0, 7 2.5, 0 5" fill={style.yellow}/>
        </marker>
        <marker id="arrInr" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto">
          <polygon points="0 0, 7 2.5, 0 5" fill={style.orange}/>
        </marker>
      </defs>
      <line x1="280" y1="100" x2="355" y2="100" stroke={style.yellow} strokeWidth="2.5" markerEnd="url(#arrTrn)"/>
      <text x="310" y="95" fill={style.yellow} fontSize="10">a</text>
      {/* Pendulum inside train */}
      <circle cx="185" cy="125" r="4" fill={style.dim}/>
      <line x1="185" y1="125" x2="225" y2="165" stroke={style.dim} strokeWidth="2"/>
      <circle cx="225" cy="165" r="10" fill={style.blue} stroke="#93c5fd" strokeWidth="1.5"/>
      {/* Vertical reference */}
      <line x1="185" y1="125" x2="185" y2="175" stroke={style.dim} strokeWidth="1" strokeDasharray="3,2"/>
      {/* Angle θ₀ */}
      <path d="M 185,145 A 20,20 0 0,1 200,158" fill="none" stroke={style.yellow} strokeWidth="1.5"/>
      <text x="200" y="153" fill={style.yellow} fontSize="10">θ₀</text>
      {/* Inertial force arrow on bob */}
      <line x1="225" y1="165" x2="185" y2="165" stroke={style.orange} strokeWidth="1.5" markerEnd="url(#arrInr)"/>
      <text x="190" y="182" fill={style.orange} fontSize="9">ma（慣性力）</text>
      {/* Gravity */}
      <line x1="225" y1="168" x2="225" y2="188" stroke={style.red} strokeWidth="1.5" markerEnd="url(#arrInr)"/>
      <text x="232" y="183" fill={style.red} fontSize="9">mg</text>
      {/* g_eff label */}
      <text x="120" y="115" fill={style.dim} fontSize="9">g_eff = √(g²+a²)</text>
    </svg>
  );
}

function Mechanics012() {
  return (
    <svg {...svgProps} viewBox="0 0 380 200">
      {/* Wall (right) */}
      <rect x="335" y="20" width="20" height="155" fill="#374151" stroke={style.dim} strokeWidth="1"/>
      {/* Inclined surface */}
      <polygon points="30,170 335,170 335,60" fill="#1f2937" stroke={style.dim} strokeWidth="1.5"/>
      {/* Angle θ */}
      <path d="M 75,170 A 45,45 0 0,1 75,135" fill="none" stroke={style.yellow} strokeWidth="1.5"/>
      <text x="85" y="158" fill={style.yellow} fontSize="11">θ</text>
      {/* Block */}
      <rect x="190" y="108" width="50" height="38" rx="3" fill="#1e3a5f" stroke={style.blue} strokeWidth="2"
        transform="rotate(-17, 215, 127)"/>
      <text x="215" y="127" textAnchor="middle" fill={style.blue} fontSize="10">m</text>
      {/* Spring */}
      {[0,1,2,3,4,5].map((i) => (
        <line key={i}
          x1={245+i*13} y1={112-i*4}
          x2={258+i*13} y2={116-i*4}
          stroke={style.yellow} strokeWidth="1.5"/>
      ))}
      <text x="290" y="105" fill={style.yellow} fontSize="10">k</text>
      {/* Friction arrow */}
      <defs>
        <marker id="arrFric" markerWidth="6" markerHeight="5" refX="6" refY="2.5" orient="auto">
          <polygon points="0 0, 6 2.5, 0 5" fill={style.green}/>
        </marker>
      </defs>
      <line x1="212" y1="121" x2="195" y2="108" stroke={style.green} strokeWidth="1.5" markerEnd="url(#arrFric)"/>
      <text x="180" y="105" fill={style.green} fontSize="9">μmgcosθ</text>
      {/* Gravity */}
      <line x1="218" y1="130" x2="218" y2="155" stroke={style.red} strokeWidth="1.5" markerEnd="url(#arrFric)"/>
      <text x="224" y="150" fill={style.red} fontSize="9">mg</text>
      {/* Initial position mark */}
      <text x="195" y="88" fill={style.dim} fontSize="9">初期位置 x=A</text>
    </svg>
  );
}

function Atomic004() {
  return (
    <svg {...svgProps} viewBox="0 0 400 200">
      <defs>
        <marker id="arrNuc" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto">
          <polygon points="0 0, 7 2.5, 0 5" fill={style.yellow}/>
        </marker>
      </defs>
      {/* DT fusion */}
      <text x="100" y="20" textAnchor="middle" fill={style.blue} fontSize="11" fontWeight="bold">核融合</text>
      {/* D nucleus */}
      <circle cx="30" cy="70" r="18" fill="#1e3a5f" stroke={style.blue} strokeWidth="1.5"/>
      <text x="30" y="74" textAnchor="middle" fill={style.blue} fontSize="10">²H</text>
      {/* T nucleus */}
      <circle cx="30" cy="110" r="18" fill="#1a3324" stroke={style.green} strokeWidth="1.5"/>
      <text x="30" y="114" textAnchor="middle" fill={style.green} fontSize="10">³H</text>
      {/* Arrow to reaction */}
      <line x1="48" y1="90" x2="90" y2="90" stroke={style.yellow} strokeWidth="2" markerEnd="url(#arrNuc)"/>
      {/* He-4 */}
      <circle cx="130" cy="75" r="22" fill="#3b1500" stroke={style.orange} strokeWidth="1.5"/>
      <text x="130" y="79" textAnchor="middle" fill={style.orange} fontSize="10">⁴He</text>
      {/* neutron */}
      <circle cx="130" cy="108" r="10" fill="#2d2d00" stroke={style.yellow} strokeWidth="1.5"/>
      <text x="130" y="112" textAnchor="middle" fill={style.yellow} fontSize="8">n</text>
      <text x="100" y="155" textAnchor="middle" fill={style.dim} fontSize="9">Q = 17.6 MeV</text>
      {/* Fission divider */}
      <line x1="190" y1="10" x2="190" y2="190" stroke={style.dim} strokeWidth="1" strokeDasharray="4,3"/>
      {/* U-235 fission */}
      <text x="300" y="20" textAnchor="middle" fill={style.red} fontSize="11" fontWeight="bold">核分裂</text>
      <circle cx="255" cy="90" r="22" fill="#2d0a0a" stroke={style.red} strokeWidth="1.5"/>
      <text x="255" y="94" textAnchor="middle" fill={style.red} fontSize="9">²³⁵U+n</text>
      <line x1="278" y1="90" x2="308" y2="75" stroke={style.yellow} strokeWidth="2" markerEnd="url(#arrNuc)"/>
      <line x1="278" y1="90" x2="308" y2="108" stroke={style.yellow} strokeWidth="2" markerEnd="url(#arrNuc)"/>
      <circle cx="330" cy="65" r="16" fill="#1e3a5f" stroke={style.blue} strokeWidth="1.5"/>
      <text x="330" y="69" textAnchor="middle" fill={style.blue} fontSize="8">¹⁴⁰Ba</text>
      <circle cx="330" cy="112" r="16" fill="#1a3324" stroke={style.green} strokeWidth="1.5"/>
      <text x="330" y="116" textAnchor="middle" fill={style.green} fontSize="8">⁹³Kr</text>
      <text x="300" y="155" textAnchor="middle" fill={style.dim} fontSize="9">Q ≈ 174 MeV</text>
    </svg>
  );
}

function Mechanics014() {
  return (
    <svg {...svgProps} viewBox="0 0 400 220">
      <defs>
        <marker id="arrProj" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto">
          <polygon points="0 0, 7 2.5, 0 5" fill={style.yellow}/>
        </marker>
        <marker id="arrFrag" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto">
          <polygon points="0 0, 7 2.5, 0 5" fill={style.red}/>
        </marker>
      </defs>
      {/* Trajectory before apex */}
      <path d="M 30,180 Q 130,40 230,80" fill="none" stroke={style.dim} strokeWidth="1.5" strokeDasharray="5,3"/>
      {/* Apex point */}
      <circle cx="230" cy="80" r="8" fill={style.yellow}/>
      {/* Explosion marker */}
      {[0,45,90,135,180,225,270,315].map((deg) => (
        <line key={deg}
          x1={230} y1={80}
          x2={230 + Math.cos(deg*Math.PI/180)*15}
          y2={80 + Math.sin(deg*Math.PI/180)*15}
          stroke={style.orange} strokeWidth="1" opacity="0.8"/>
      ))}
      <text x="230" y="62" textAnchor="middle" fill={style.orange} fontSize="9">爆発!</text>
      {/* Fragment m₁ (stays at apex → falls) */}
      <line x1="230" y1="80" x2="230" y2="170" stroke={style.blue} strokeWidth="1.5" strokeDasharray="3,2" markerEnd="url(#arrProj)"/>
      <circle cx="230" cy="180" r="7" fill={style.blue}/>
      <text x="245" y="130" fill={style.blue} fontSize="9">m₁（落下）</text>
      {/* Fragment m₂ (flies far right) */}
      <path d="M 230,80 Q 300,100 370,175" fill="none" stroke={style.red} strokeWidth="2" markerEnd="url(#arrFrag)"/>
      <circle cx="370" cy="182" r="7" fill={style.red}/>
      <text x="320" y="85" fill={style.red} fontSize="9">m₂（遠くへ）</text>
      <text x="280" y="95" fill={style.red} fontSize="8">v₂=MV₀cosα/m₂</text>
      {/* Ground */}
      <line x1="10" y1="190" x2="390" y2="190" stroke={style.dim} strokeWidth="1.5"/>
      {/* Labels */}
      <text x="30" y="175" fill={style.dim} fontSize="9">初速 V₀</text>
      <text x="25" y="188" fill={style.dim} fontSize="8">角度 α</text>
      <path d="M 30,180 A 30,30 0 0,1 58,165" fill="none" stroke={style.yellow} strokeWidth="1"/>
      <text x="50" y="168" fill={style.yellow} fontSize="9">α</text>
    </svg>
  );
}

function Atomic005() {
  return (
    <svg {...svgProps} viewBox="0 0 380 200">
      <defs>
        <marker id="arrXR" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto">
          <polygon points="0 0, 7 2.5, 0 5" fill={style.yellow}/>
        </marker>
        <marker id="arrXRg" markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto">
          <polygon points="0 0, 7 2.5, 0 5" fill={style.green}/>
        </marker>
      </defs>
      {/* X-ray tube outline */}
      <rect x="20" y="40" width="340" height="120" rx="10" fill="#0f172a" stroke={style.dim} strokeWidth="1.5"/>
      {/* Cathode */}
      <rect x="35" y="75" width="20" height="50" rx="3" fill="#374151" stroke={style.blue} strokeWidth="1.5"/>
      <text x="45" y="140" textAnchor="middle" fill={style.blue} fontSize="8">陰極</text>
      {/* Electrons */}
      <line x1="55" y1="100" x2="120" y2="100" stroke={style.blue} strokeWidth="1.5" markerEnd="url(#arrXR)"/>
      <text x="87" y="93" fill={style.blue} fontSize="9">e⁻ (eV)</text>
      {/* Anode/Target */}
      <rect x="125" y="60" width="20" height="80" rx="2" fill="#7c3aed" stroke="#a78bfa" strokeWidth="1.5"/>
      <text x="135" y="155" textAnchor="middle" fill="#a78bfa" fontSize="8">ターゲット Z</text>
      {/* Bremsstrahlung X-rays (continuous) */}
      <path d="M 145,100 Q 200,60 260,80 Q 310,95 360,90" fill="none" stroke={style.yellow} strokeWidth="2"/>
      <text x="300" y="72" fill={style.yellow} fontSize="8">制動X線</text>
      {/* Characteristic X-ray */}
      <line x1="145" y1="100" x2="310" y2="115" stroke={style.green} strokeWidth="2"/>
      <circle cx="310" cy="115" r="4" fill={style.green}/>
      <text x="250" y="130" fill={style.green} fontSize="8">特性X線 Kα</text>
      {/* Voltage label */}
      <text x="45" y="165" fill={style.dim} fontSize="8">加速電圧 V</text>
      <text x="45" y="178" fill={style.dim} fontSize="8">λ_min = hc/eV</text>
      {/* Energy diagram right side */}
      <line x1="330" y1="60" x2="370" y2="60" stroke={style.dim} strokeWidth="1.5"/>
      <line x1="330" y1="90" x2="370" y2="90" stroke={style.blue} strokeWidth="1.5" strokeDasharray="3,2"/>
      <text x="375" y="64" fill={style.dim} fontSize="8">K殻</text>
      <text x="375" y="94" fill={style.blue} fontSize="8">L殻</text>
      <line x1="350" y1="60" x2="350" y2="90" stroke={style.green} strokeWidth="1.5" markerEnd="url(#arrXRg)"/>
    </svg>
  );
}

function Electro006() {
  return (
    <svg {...svgProps} viewBox="0 0 340 220">
      {/* Outer cylinder */}
      <ellipse cx="170" cy="110" rx="120" ry="50" fill="none" stroke={style.dim} strokeWidth="1.5"/>
      <ellipse cx="170" cy="40" rx="120" ry="50" fill="none" stroke={style.dim} strokeWidth="1.5" opacity="0.5"/>
      <line x1="50" y1="110" x2="50" y2="40" stroke={style.dim} strokeWidth="1.5"/>
      <line x1="290" y1="110" x2="290" y2="40" stroke={style.dim} strokeWidth="1.5"/>
      <text x="310" y="80" fill={style.dim} fontSize="9">b（外）</text>
      {/* Inner cylinder */}
      <ellipse cx="170" cy="110" rx="50" ry="20" fill="#1e3a5f" stroke={style.blue} strokeWidth="2"/>
      <ellipse cx="170" cy="40" rx="50" ry="20" fill="#1e3a5f" stroke={style.blue} strokeWidth="2" opacity="0.7"/>
      <line x1="120" y1="110" x2="120" y2="40" stroke={style.blue} strokeWidth="2"/>
      <line x1="220" y1="110" x2="220" y2="40" stroke={style.blue} strokeWidth="2"/>
      <text x="135" y="80" fill={style.blue} fontSize="9">a（内）</text>
      {/* E field lines (radial) */}
      {[0,60,120,180,240,300].map((deg) => {
        const rad = deg*Math.PI/180;
        const x1 = 170 + Math.cos(rad)*52;
        const y1 = 110 + Math.sin(rad)*22;
        const x2 = 170 + Math.cos(rad)*118;
        const y2 = 110 + Math.sin(rad)*48;
        return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} stroke={style.yellow} strokeWidth="1" opacity="0.7"/>;
      })}
      {/* Labels */}
      <text x="170" y="80" textAnchor="middle" fill={style.blue} fontSize="9">+λ</text>
      <text x="275" y="110" fill={style.orange} fontSize="8">−λ</text>
      <text x="170" y="195" textAnchor="middle" fill={style.dim} fontSize="9">E(r) = λ/(2πε₀r)、C/l = 2πε₀/ln(b/a)</text>
    </svg>
  );
}

function Thermo003() {
  return (
    <svg {...svgProps} viewBox="0 0 360 240">
      {/* Axes */}
      <line x1="50" y1="210" x2="320" y2="210" stroke={style.dim} strokeWidth="1.5"/>
      <line x1="50" y1="210" x2="50" y2="20" stroke={style.dim} strokeWidth="1.5"/>
      <text x="200" y="228" textAnchor="middle" fill={style.dim} fontSize="12">V</text>
      <text x="30" y="115" fill={style.dim} fontSize="12">P</text>
      {/* Polytropic curves for different n */}
      {/* n=γ (adiabatic, steepest) */}
      <path d="M 90,50 Q 160,100 270,180" fill="none" stroke={style.blue} strokeWidth="2"/>
      <text x="278" y="175" fill={style.blue} fontSize="9">n=γ（断熱）</text>
      {/* n=1 (isothermal) */}
      <path d="M 90,65 Q 165,110 270,185" fill="none" stroke={style.green} strokeWidth="2"/>
      <text x="278" y="188" fill={style.green} fontSize="9">n=1（等温）</text>
      {/* n=0 (isobaric, horizontal) */}
      <line x1="90" y1="120" x2="270" y2="120" stroke={style.orange} strokeWidth="2"/>
      <text x="278" y="122" fill={style.orange} fontSize="9">n=0（等圧）</text>
      {/* n→∞ (isochoric, vertical) */}
      <line x1="160" y1="50" x2="160" y2="210" stroke={style.red} strokeWidth="2"/>
      <text x="165" y="45" fill={style.red} fontSize="9">n→∞（等積）</text>
      {/* Label */}
      <text x="185" y="15" textAnchor="middle" fill={style.dim} fontSize="10">PVⁿ = const（ポリトロープ）</text>
    </svg>
  );
}

// Diagram map
const diagramMap: Record<string, React.FC> = {
  "mechanics-001": Mechanics001,
  "mechanics-002": Mechanics002,
  "mechanics-003": Mechanics003,
  "mechanics-004": Mechanics004,
  "mechanics-005": Mechanics005,
  "mechanics-007": Mechanics007,
  "mechanics-008": Mechanics008,
  "mechanics-009": Mechanics009,
  "mechanics-010": Mechanics010,
  "electro-001": Electro001,
  "electro-002": Electro002,
  "electro-004": Electro004,
  "thermo-001": Thermo001,
  "wave-001": Wave001,
  "wave-002": Wave002,
  "atomic-001": Atomic001,
  "atomic-003": Atomic003,
  "electro-003": Electro003,
  "atomic-002": Atomic002,
  "mechanics-006": Mechanics006,
  "electro-005": Electro005,
  "electro-006": Electro006,
  "thermo-002": Thermo002,
  "thermo-003": Thermo003,
  "wave-003": Wave003,
  "wave-004": Wave004,
  "thermo-004": Thermo004,
  "wave-005": Wave005,
  "wave-006": Wave006,
  "electro-007": Electro007,
  "mechanics-011": Mechanics011,
  "mechanics-012": Mechanics012,
  "mechanics-013": Mechanics013,
  "mechanics-014": Mechanics014,
  "electro-008": Electro008,
  "atomic-004": Atomic004,
  "atomic-005": Atomic005,
  "mechanics-015": Mechanics015,
  "mechanics-016": Mechanics016,
  "electro-009": Electro009,
  "electro-010": Electro010,
  "thermo-005": Thermo005,
  "wave-007": Wave007,
  "atomic-006": Atomic006,
};

export default function ProblemDiagram({ id }: { id: string }) {
  const Diagram = diagramMap[id];
  if (!Diagram) return null;

  return (
    <div className="bg-gray-950 border border-gray-800 rounded-2xl p-4 mb-6">
      <p className="text-xs text-gray-600 mb-3 uppercase tracking-wide font-medium">図解</p>
      <Diagram />
    </div>
  );
}
