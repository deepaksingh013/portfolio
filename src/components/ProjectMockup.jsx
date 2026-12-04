/* eslint-disable @next/next/no-img-element */
// Generates an illustrated preview for each project from its layout + colors.
// If you add `image: "/projects/xyz.png"` to a project, the real image is shown instead.

const INK = "#262338";
const LINE = "#E7E3EE";
const SOFT = "#F5F3F9";

function Browser({ children, url }) {
  return (
    <g className="mk-window">
      <rect x="60" y="66" width="520" height="350" rx="16" fill={INK} opacity=".14" />
      <rect x="60" y="56" width="520" height="350" rx="16" fill="#fff" stroke={INK} strokeWidth="1.5" />
      <path d="M61.5 90 V70 a12.5 12.5 0 0 1 12.5 -12.5 H566 a12.5 12.5 0 0 1 12.5 12.5 V90 Z" fill="#F4F5F9" />
      <line x1="60" y1="90" x2="580" y2="90" stroke={INK} strokeWidth="1.5" />
      <circle cx="84" cy="73" r="6" fill="#FF5F57" />
      <circle cx="102" cy="73" r="6" fill="#FEBC2E" />
      <circle cx="120" cy="73" r="6" fill="#28C840" />
      <rect x="210" y="64" width="220" height="18" rx="9" fill="#fff" stroke={LINE} strokeWidth="1.5" />
      <text x="320" y="77" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#8B8794">
        {url}
      </text>
      {children}
    </g>
  );
}

function Dashboard({ c1, c2 }) {
  const bars = [60, 95, 75, 130, 105, 150, 120];
  return (
    <>
      <rect x="61.5" y="91.5" width="110" height="313" fill={SOFT} />
      <circle cx="88" cy="114" r="10" fill={c1} />
      <rect x="104" y="109" width="50" height="10" rx="5" fill={INK} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x="78" y={146 + i * 30} width={i === 0 ? 80 : 64} height="12" rx="6" fill={i === 0 ? c1 : "#E3E0EA"} />
      ))}
      {[0, 1, 2].map((i) => (
        <g key={i} className="mk-float" style={{ transitionDelay: `${i * 60}ms` }}>
          <rect x={188 + i * 128} y="106" width="116" height="66" rx="12" fill="#fff" stroke={LINE} strokeWidth="2" />
          <rect x={202 + i * 128} y="120" width="44" height="8" rx="4" fill="#C9C5D3" />
          <rect x={202 + i * 128} y="138" width={60 + i * 8} height="18" rx="6" fill={i === 1 ? c2 : c1} />
        </g>
      ))}
      <rect x="188" y="186" width="244" height="204" rx="12" fill="#fff" stroke={LINE} strokeWidth="2" />
      <rect x="204" y="200" width="80" height="9" rx="4.5" fill={INK} />
      {bars.map((h, i) => (
        <rect key={i} className="mk-bar" x={206 + i * 31} y={376 - h} width="18" height={h} rx="6" fill={i % 2 ? c2 : c1} />
      ))}
      <rect x="444" y="186" width="122" height="204" rx="12" fill="#fff" stroke={LINE} strokeWidth="2" />
      <circle cx="505" cy="250" r="36" fill="none" stroke="#EEEAF4" strokeWidth="14" />
      <circle
        className="mk-donut"
        cx="505"
        cy="250"
        r="36"
        fill="none"
        stroke={c1}
        strokeWidth="14"
        strokeDasharray="160 226"
        strokeLinecap="round"
        transform="rotate(-90 505 250)"
      />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <circle cx="464" cy={318 + i * 22} r="5" fill={[c1, c2, "#F5B544"][i]} />
          <rect x="476" y={314 + i * 22} width={70 - i * 12} height="8" rx="4" fill="#D9D5E2" />
        </g>
      ))}
    </>
  );
}

function Shop({ c1, c2 }) {
  return (
    <>
      <rect x="80" y="104" width="60" height="12" rx="6" fill={INK} />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={340 + i * 56} y="106" width="40" height="8" rx="4" fill="#CFCBD8" />
      ))}
      <circle cx="550" cy="110" r="11" fill={c1} stroke={INK} strokeWidth="1.25" />
      <rect x="80" y="130" width="480" height="118" rx="14" fill={c2} opacity=".35" />
      <rect x="100" y="152" width="170" height="18" rx="9" fill={INK} />
      <rect x="100" y="178" width="130" height="18" rx="9" fill={INK} />
      <rect x="100" y="208" width="90" height="26" rx="13" fill={c1} stroke={INK} strokeWidth="1.25" />
      <g className="mk-float">
        <circle cx="440" cy="190" r="50" fill="#fff" stroke={INK} strokeWidth="1.5" />
        <path d="M418 200 L462 200 L455 232 L425 232 Z" fill={c1} stroke={INK} strokeWidth="1.5" />
        <ellipse cx="440" cy="176" rx="10" ry="24" fill="#34D399" stroke={INK} strokeWidth="1.5" />
        <ellipse cx="424" cy="186" rx="9" ry="18" transform="rotate(-35 424 186)" fill="#34D399" stroke={INK} strokeWidth="1.5" />
        <ellipse cx="456" cy="186" rx="9" ry="18" transform="rotate(35 456 186)" fill="#34D399" stroke={INK} strokeWidth="1.5" />
      </g>
      {[0, 1, 2, 3].map((i) => (
        <g key={i} className="mk-float" style={{ transitionDelay: `${i * 50}ms` }}>
          <rect x={80 + i * 122} y="262" width="110" height="130" rx="12" fill="#fff" stroke={LINE} strokeWidth="2" />
          <rect x={88 + i * 122} y="270" width="94" height="66" rx="8" fill={[c1, c2, "#7C5CFF", "#34D399"][i]} opacity=".8" />
          <rect x={88 + i * 122} y="346" width="60" height="8" rx="4" fill={INK} />
          <rect x={88 + i * 122} y="364" width="36" height="16" rx="8" fill={SOFT} stroke={LINE} />
          <circle cx={170 + i * 122} cy="372" r="9" fill={INK} />
        </g>
      ))}
    </>
  );
}

function Landing({ c1, c2 }) {
  return (
    <>
      <rect x="80" y="104" width="54" height="12" rx="6" fill={INK} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={330 + i * 54} y="106" width="38" height="8" rx="4" fill="#CFCBD8" />
      ))}
      <rect x="180" y="136" width="280" height="22" rx="11" fill={INK} />
      <rect x="220" y="166" width="200" height="22" rx="11" fill={c1} />
      <rect x="230" y="198" width="180" height="8" rx="4" fill="#CFCBD8" />
      <rect x="260" y="212" width="120" height="8" rx="4" fill="#CFCBD8" />
      <rect x="268" y="230" width="104" height="28" rx="14" fill={c2} stroke={INK} strokeWidth="1.5" />
      <clipPath id="landing-clip">
        <rect x="61.5" y="91.5" width="517" height="313" rx="0" />
      </clipPath>
      <g clipPath="url(#landing-clip)">
        <circle className="mk-sun" cx="440" cy="330" r="40" fill={c2} stroke={INK} strokeWidth="1.5" />
        <path d="M61 406 L170 290 L250 360 L330 270 L460 406 Z" fill={c1} stroke={INK} strokeWidth="1.5" />
        <path d="M300 406 L420 320 L500 370 L580 330 L580 406 Z" fill={INK} opacity=".85" />
        <g className="mk-float">
          <ellipse cx="150" cy="282" rx="34" ry="12" fill="#fff" stroke={INK} strokeWidth="1.25" />
          <ellipse cx="520" cy="270" rx="28" ry="10" fill="#fff" stroke={INK} strokeWidth="1.25" />
        </g>
      </g>
    </>
  );
}

function Chat({ c1, c2 }) {
  const msgs = [
    { me: false, w: 180, y: 112 },
    { me: true, w: 150, y: 152 },
    { me: false, w: 220, y: 192 },
    { me: true, w: 120, y: 232 },
    { me: false, w: 160, y: 272 },
  ];
  return (
    <>
      <rect x="61.5" y="91.5" width="140" height="313" fill={SOFT} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i}>
          <circle cx="86" cy={118 + i * 44} r="13" fill={[c1, c2, "#F5B544", "#34D399", "#3CC6F5", "#F87171"][i]} stroke={INK} strokeWidth="1.25" />
          <rect x="108" y={110 + i * 44} width="70" height="8" rx="4" fill={i === 1 ? INK : "#C9C5D3"} />
          <rect x="108" y={123 + i * 44} width="46" height="6" rx="3" fill="#DDD9E5" />
        </g>
      ))}
      {msgs.map((m, i) => (
        <g key={i} className="mk-float" style={{ transitionDelay: `${i * 50}ms` }}>
          <rect
            x={m.me ? 560 - m.w : 220}
            y={m.y}
            width={m.w}
            height="28"
            rx="14"
            fill={m.me ? c1 : "#F1EFF5"}
            stroke={m.me ? INK : "none"}
            strokeWidth="2"
          />
        </g>
      ))}
      <g className="mk-typing">
        <rect x="220" y="314" width="62" height="26" rx="13" fill="#F1EFF5" />
        <circle cx="238" cy="327" r="4" fill="#8B8794" />
        <circle cx="251" cy="327" r="4" fill="#8B8794" />
        <circle cx="264" cy="327" r="4" fill="#8B8794" />
      </g>
      <rect x="220" y="358" width="300" height="32" rx="16" fill="#fff" stroke={LINE} strokeWidth="2" />
      <circle cx="546" cy="374" r="16" fill={c2} stroke={INK} strokeWidth="1.25" />
    </>
  );
}

function Blog({ c1, c2 }) {
  return (
    <>
      <rect x="80" y="104" width="60" height="12" rx="6" fill={INK} />
      <rect x="500" y="102" width="60" height="16" rx="8" fill={c2} />
      <rect x="200" y="132" width="60" height="16" rx="8" fill={c2} opacity=".25" />
      <rect x="200" y="158" width="240" height="18" rx="9" fill={INK} />
      <rect x="200" y="182" width="190" height="18" rx="9" fill={INK} />
      <circle cx="212" cy="222" r="12" fill={c2} stroke={INK} strokeWidth="1.25" />
      <rect x="232" y="217" width="80" height="9" rx="4.5" fill="#C9C5D3" />
      <g className="mk-float">
        <rect x="200" y="246" width="240" height="96" rx="12" fill={c1} stroke={INK} strokeWidth="1.5" />
        <circle cx="260" cy="294" r="26" fill={c2} />
        <rect x="310" y="270" width="100" height="48" rx="10" fill="#fff" opacity=".2" />
      </g>
      {[0, 1, 2].map((i) => (
        <rect key={i} x="200" y={356 + i * 14} width={[240, 220, 160][i]} height="7" rx="3.5" fill="#D9D5E2" />
      ))}
    </>
  );
}

function Kanban({ c1, c2 }) {
  const cols = [3, 2, 3];
  return (
    <>
      {cols.map((n, ci) => (
        <g key={ci}>
          <rect x={78 + ci * 168} y="104" width="152" height="288" rx="12" fill={SOFT} />
          <circle cx={94 + ci * 168} cy="122" r="5" fill={[c1, c2, "#34D399"][ci]} />
          <rect x={106 + ci * 168} y="118" width="60" height="8" rx="4" fill={INK} />
          {Array.from({ length: n }).map((_, i) => (
            <g key={i} className={ci === 1 && i === 0 ? "mk-drag" : "mk-float"} style={{ transitionDelay: `${(ci * 3 + i) * 40}ms` }}>
              <rect x={88 + ci * 168} y={140 + i * 82} width="132" height="70" rx="10" fill="#fff" stroke={ci === 1 && i === 0 ? INK : LINE} strokeWidth="2" />
              <rect x={98 + ci * 168} y={150 + i * 82} width="36" height="10" rx="5" fill={[c1, c2, "#F472B6"][(ci + i) % 3]} />
              <rect x={98 + ci * 168} y={168 + i * 82} width="100" height="7" rx="3.5" fill="#C9C5D3" />
              <rect x={98 + ci * 168} y={180 + i * 82} width="70" height="7" rx="3.5" fill="#DDD9E5" />
              <circle cx={206 + ci * 168} cy={196 + i * 82} r="7" fill={[c2, c1, "#3CC6F5"][i % 3]} stroke={INK} strokeWidth="1.5" />
            </g>
          ))}
        </g>
      ))}
    </>
  );
}

function Mobile({ c1, c2 }) {
  return (
    <>
      <g className="mk-phone mk-phone--a" transform="rotate(-7 245 220)">
        <rect x="178" y="58" width="150" height="320" rx="28" fill={INK} opacity=".16" transform="translate(0 10)" />
        <rect x="170" y="50" width="150" height="320" rx="28" fill={INK} />
        <rect x="178" y="58" width="134" height="304" rx="21" fill="#fff" />
        <rect x="220" y="64" width="50" height="10" rx="5" fill={INK} />
        <rect x="190" y="88" width="70" height="10" rx="5" fill={INK} />
        <circle cx="245" cy="160" r="42" fill="none" stroke="#EEEAF4" strokeWidth="14" />
        <circle
          className="mk-donut"
          cx="245"
          cy="160"
          r="42"
          fill="none"
          stroke={c1}
          strokeWidth="14"
          strokeLinecap="round"
          strokeDasharray="190 264"
          transform="rotate(-90 245 160)"
        />
        <text x="245" y="166" textAnchor="middle" fontSize="18" fontWeight="700" fontFamily="sans-serif" fill={INK}>
          72%
        </text>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x={188 + i * 40} y="222" width="34" height="44" rx="10" fill={[c1, c2, "#F5B544"][i]} opacity=".9" />
          </g>
        ))}
        <rect x="188" y="280" width="114" height="26" rx="10" fill={SOFT} />
        <rect x="188" y="314" width="114" height="26" rx="10" fill={SOFT} />
      </g>
      <g className="mk-phone mk-phone--b" transform="rotate(7 395 230)">
        <rect x="328" y="78" width="150" height="320" rx="28" fill={INK} opacity=".16" transform="translate(0 10)" />
        <rect x="320" y="70" width="150" height="320" rx="28" fill={INK} />
        <rect x="328" y="78" width="134" height="304" rx="21" fill="#fff" />
        <rect x="370" y="84" width="50" height="10" rx="5" fill={INK} />
        <rect x="340" y="108" width="80" height="10" rx="5" fill={INK} />
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect x="340" y={132 + i * 56} width="110" height="46" rx="12" fill={SOFT} />
            <circle cx="360" cy={155 + i * 56} r="12" fill={[c1, c2, "#F472B6", "#F5B544"][i]} stroke={INK} strokeWidth="1.25" />
            <rect x="380" y={146 + i * 56} width="56" height="7" rx="3.5" fill={INK} />
            <rect x="380" y={160 + i * 56} width={30 + i * 6} height="6" rx="3" fill={c1} />
          </g>
        ))}
      </g>
    </>
  );
}

const LAYOUTS = { dashboard: Dashboard, shop: Shop, landing: Landing, chat: Chat, blog: Blog, kanban: Kanban };

export default function ProjectMockup({ project, className = "" }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`${project.title} preview`}
        className={`mockup mockup--img ${className}`}
        style={project.imagePosition ? { objectPosition: project.imagePosition } : undefined}
      />
    );
  }
  const [c1, c2] = project.colors;
  const id = `mk-${project.slug}`;
  const Content = LAYOUTS[project.layout];
  return (
    <svg
      viewBox="0 0 640 440"
      preserveAspectRatio="xMidYMid slice"
      className={`mockup ${className}`}
      role="img"
      aria-label={`${project.title} preview illustration`}
    >
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={c1} />
          <stop offset="1" stopColor={c2} />
        </linearGradient>
        <pattern id={`${id}-dots`} width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.6" fill="#fff" opacity=".28" />
        </pattern>
      </defs>
      <rect width="640" height="440" fill={`url(#${id}-bg)`} />
      <rect width="640" height="440" fill={`url(#${id}-dots)`} />
      <circle className="mk-orb" cx="570" cy="50" r="90" fill="#fff" opacity=".14" />
      <circle className="mk-orb mk-orb--b" cx="60" cy="410" r="120" fill="#fff" opacity=".1" />
      {project.layout === "mobile" || !Content ? (
        <Mobile c1={c1} c2={c2} />
      ) : (
        <Browser url={`${project.slug}.app`}>
          <Content c1={c1} c2={c2} />
        </Browser>
      )}
    </svg>
  );
}
