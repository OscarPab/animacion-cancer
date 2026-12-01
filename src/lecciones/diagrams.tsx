import React from "react";

type Scene = (frame: number) => React.ReactNode;

const ink = "#e8eef6";
const gold = "#e4c07a";
const pos = "#ffb15a";
const neg = "#7ec8ff";
const mint = "#9be7c4";
const dim = "rgba(232,238,246,0.55)";

function Arrow({ x1, y1, x2, y2, color = gold, sw = 4 }: { x1: number; y1: number; x2: number; y2: number; color?: string; sw?: number }) {
  const ang = Math.atan2(y2 - y1, x2 - x1);
  if (Math.hypot(x2 - x1, y2 - y1) < 8) return null;
  const hx = x2 - Math.cos(ang) * 12;
  const hy = y2 - Math.sin(ang) * 12;
  const p = [
    [x2, y2],
    [x2 - 16 * Math.cos(ang) + 7 * Math.sin(ang), y2 - 16 * Math.sin(ang) - 7 * Math.cos(ang)],
    [x2 - 16 * Math.cos(ang) - 7 * Math.sin(ang), y2 - 16 * Math.sin(ang) + 7 * Math.cos(ang)],
  ]
    .map((q) => q.join(","))
    .join(" ");
  return (
    <g>
      <line x1={x1} y1={y1} x2={hx} y2={hy} stroke={color} strokeWidth={sw} strokeLinecap="round" />
      <polygon points={p} fill={color} />
    </g>
  );
}

function Charge({ x, y, sign, r = 36, label }: { x: number; y: number; sign: "+" | "-"; r?: number; label?: string }) {
  const sw = Math.max(5, r / 6);
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={sign === "+" ? pos : neg} />
      <line x1={x - r * 0.42} y1={y} x2={x + r * 0.42} y2={y} stroke="#1a1208" strokeWidth={sw} strokeLinecap="round" />
      {sign === "+" ? <line x1={x} y1={y - r * 0.42} x2={x} y2={y + r * 0.42} stroke="#1a1208" strokeWidth={sw} strokeLinecap="round" /> : null}
      {label ? (
        <text x={x} y={y + r + 32} textAnchor="middle" fontSize={22} fill={ink} fontFamily="Inter, sans-serif">
          {label}
        </text>
      ) : null}
    </g>
  );
}

function Txt({ x, y, children, fill = ink, size = 22, anchor = "middle" }: { x: number; y: number; children: string; fill?: string; size?: number; anchor?: "middle" | "start" | "end" }) {
  return (
    <text x={x} y={y} fill={fill} fontSize={size} textAnchor={anchor} fontFamily="Inter, sans-serif">
      {children}
    </text>
  );
}

function Chart({ frame, fn, title, xlabel, ylabel, color = gold }: { frame: number; fn: (x: number) => number; title: string; xlabel: string; ylabel: string; color?: string }) {
  const p = Math.min(1, frame / 80);
  const pts: string[] = [];
  for (let i = 0; i <= 40 * p; i++) {
    const x = i / 40;
    const y = fn(x);
    pts.push(`${120 + x * 620},${560 - y * 380}`);
  }
  return (
    <g>
      <Txt x={450} y={70} size={28}>{title}</Txt>
      <line x1={120} y1={560} x2={760} y2={560} stroke={dim} strokeWidth={2} />
      <line x1={120} y1={560} x2={120} y2={140} stroke={dim} strokeWidth={2} />
      <Txt x={760} y={598} size={20} fill={dim}>{xlabel}</Txt>
      <Txt x={70} y={150} size={20} fill={dim}>{ylabel}</Txt>
      {pts.length > 1 ? <polyline points={pts.join(" ")} fill="none" stroke={color} strokeWidth={5} /> : null}
    </g>
  );
}

const signos: Scene = (f) => (
  <g>
    <Charge x={230} y={280} sign="+" />
    <Charge x={390} y={280} sign="+" />
    <Arrow x1={210} y1={210} x2={140} y2={210} color={pos} />
    <Arrow x1={410} y1={210} x2={480} y2={210} color={pos} />
    <Txt x={310} y={390}>se repelen</Txt>
    <Charge x={560} y={280} sign="+" />
    <Charge x={730} y={280} sign="-" />
    <Arrow x1={520} y1={210} x2={600} y2={210} color={mint} />
    <Arrow x1={770} y1={210} x2={690} y2={210} color={mint} />
    <Txt x={645} y={360}>se atraen</Txt>
    <Txt x={450} y={470} size={24} fill={dim}>la materia neutra tiene tantos protones como electrones</Txt>
    {Array.from({ length: 5 }).map((_, i) => (
      <circle key={i} cx={250 + ((i * 90 + f * 2) % 420)} cy={560} r={7} fill={neg} />
    ))}
    <Txt x={450} y={640} size={20} fill={dim}>al frotar se transfieren electrones, no protones</Txt>
  </g>
);

const materiales: Scene = (f) => (
  <g>
    {[
      ["Conductor", 180, true],
      ["Aislante", 450, false],
      ["Semiconductor", 720, true],
    ].map(([name, x, moves], k) => (
      <g key={name as string}>
        <rect x={(x as number) - 110} y={160} width={220} height={360} rx={24} fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.12)" />
        <Txt x={x as number} y={130}>{name as string}</Txt>
        {Array.from({ length: 8 }).map((_, i) => {
          const drift = moves ? ((f * (k === 2 ? 0.6 : 1.6) + i * 40) % 180) : 40 + (i % 4) * 36;
          return <circle key={i} cx={(x as number) - 80 + (drift % 160)} cy={230 + (i % 4) * 70} r={8} fill={neg} />;
        })}
      </g>
    ))}
    <Txt x={450} y={620} size={22} fill={dim}>en el metal viajan; en el plástico se quedan; en el silicio se controlan</Txt>
  </g>
);

const coulomb: Scene = (f) => {
  const r = 150 + 80 * (0.5 + 0.5 * Math.sin(f / 28));
  const force = 22000 / (r * r);
  return (
    <g>
      <Charge x={450 - r / 2} y={300} sign="+" label="q1" />
      <Charge x={450 + r / 2} y={300} sign="+" label="q2" />
      <Arrow x1={450 - r / 2 - 48} y1={300} x2={450 - r / 2 - 48 - force} y2={300} />
      <Arrow x1={450 + r / 2 + 48} y1={300} x2={450 + r / 2 + 48 + force} y2={300} />
      <Txt x={450} y={500}>si r crece, las flechas se acortan: F cae como 1/r²</Txt>
    </g>
  );
};

const superposicion: Scene = () => (
  <g>
    <Charge x={250} y={520} sign="+" label="A" />
    <Charge x={650} y={520} sign="+" label="B" />
    <Charge x={450} y={180} sign="+" label="C" />
    <Arrow x1={450} y1={230} x2={330} y2={430} color={dim} sw={3} />
    <Arrow x1={450} y1={230} x2={570} y2={430} color={dim} sw={3} />
    <Arrow x1={450} y1={150} x2={450} y2={40} color={gold} sw={6} />
    <Txt x={450} y={660}>las horizontales se cancelan; queda la altura</Txt>
  </g>
);

const cuantos: Scene = (f) => {
  const n = Math.min(10, Math.floor(f / 12));
  return (
    <g>
      <Txt x={450} y={90} size={28}>q = n e</Txt>
      {Array.from({ length: n }).map((_, i) => (
        <g key={i}>
          <rect x={120 + (i % 5) * 140} y={180 + Math.floor(i / 5) * 160} width={110} height={110} rx={16} fill={i % 2 ? neg : pos} />
          <Txt x={175 + (i % 5) * 140} y={245 + Math.floor(i / 5) * 160} size={28} fill="#102033">e</Txt>
        </g>
      ))}
      <Txt x={450} y={640}>n = 0, ±1, ±2…  ·  en un sistema aislado la carga neta no cambia</Txt>
    </g>
  );
};

const atomo: Scene = () => (
  <g>
    <Charge x={280} y={300} sign="+" label="protón" r={46} />
    <Charge x={620} y={300} sign="-" label="electrón" r={28} />
    <Arrow x1={360} y1={250} x2={520} y2={250} color={gold} />
    <Arrow x1={540} y1={350} x2={380} y2={350} color={mint} />
    <Txt x={450} y={230} size={20}>eléctrica, enorme</Txt>
    <Txt x={450} y={400} size={20} fill={mint}>gravitatoria, despreciable</Txt>
    <Txt x={450} y={560}>misma distancia: el átomo de hidrógeno</Txt>
  </g>
);

const parAtrae: Scene = () => (
  <g>
    <Charge x={300} y={340} sign="+" label="+2.0 μC" r={48} />
    <Charge x={600} y={340} sign="-" label="−3.0 μC" r={48} />
    <Arrow x1={230} y1={250} x2={340} y2={250} color={mint} sw={6} />
    <Arrow x1={670} y1={250} x2={560} y2={250} color={mint} sw={6} />
    <Txt x={450} y={500}>12 cm · atracción · 3.75 N</Txt>
    <line x1={348} y1={400} x2={552} y2={400} stroke={dim} strokeWidth={2} />
    <Txt x={450} y={430} size={20} fill={dim}>r</Txt>
  </g>
);

const contacto: Scene = (f) => {
  const touch = f > 160;
  const gap = touch ? 80 : 200;
  return (
    <g>
      <Charge x={450 - gap} y={300} sign="+" label={touch ? "+2.0 μC" : "+6.0 μC"} />
      <Charge x={450 + gap} y={300} sign={touch ? "+" : "-"} label={touch ? "+2.0 μC" : "−2.0 μC"} />
      <Txt x={450} y={520}>{touch ? "después de tocarse: se repelen" : "antes de tocarse: se atraen"}</Txt>
      <Txt x={450} y={580} fill={dim}>la carga total +4.0 μC se reparte en partes iguales</Txt>
    </g>
  );
};

const campo: Scene = () => (
  <g>
    <Charge x={260} y={340} sign="+" label="q" />
    {[70, 130, 200].map((r) => (
      <Arrow key={r} x1={260 + r} y1={340} x2={260 + r + 54} y2={340} color={gold} />
    ))}
    <circle cx={680} cy={340} r={18} fill="none" stroke={mint} strokeWidth={3} />
    <Txt x={680} y={390}>q0</Txt>
    <Arrow x1={710} y1={340} x2={820} y2={340} color={mint} sw={6} />
    <Txt x={760} y={300}>E = F / q0</Txt>
    <Txt x={450} y={620}>sale de la carga positiva y se debilita con la distancia</Txt>
  </g>
);

const lineas: Scene = (f) => {
  const paths = [
    "M 250 360 C 360 180, 540 180, 660 360",
    "M 250 360 C 360 250, 540 250, 660 360",
    "M 250 360 C 360 470, 540 470, 660 360",
    "M 250 360 C 360 540, 540 540, 660 360",
  ];
  return (
    <g>
      {paths.map((d) => (
        <path key={d} d={d} fill="none" stroke={gold} strokeWidth={3} strokeDasharray="10 12" strokeDashoffset={-f} />
      ))}
      <Charge x={250} y={360} sign="+" />
      <Charge x={660} y={360} sign="-" />
      <Txt x={450} y={640}>nacen en + , terminan en − , y nunca se cruzan</Txt>
    </g>
  );
};

const dipolo: Scene = (f) => {
  const theta = (70 * Math.exp(-f / 80) * Math.PI) / 180;
  const c = Math.cos(theta);
  const s = Math.sin(theta);
  return (
    <g>
      {Array.from({ length: 6 }).map((_, i) => (
        <Arrow key={i} x1={120} y1={140 + i * 80} x2={200} y2={140 + i * 80} color="rgba(228,192,122,0.45)" sw={3} />
      ))}
      <Charge x={430 - 70 * c} y={360 + 70 * s} sign="-" />
      <Charge x={430 + 70 * c} y={360 - 70 * s} sign="+" />
      <Arrow x1={430 - 70 * c} y1={230} x2={430 + 90 * c} y2={230} color={mint} sw={5} />
      <Txt x={430} y={200}>p, de − hacia +</Txt>
      <Txt x={450} y={640}>el torque lo alinea con E; en campo uniforme la fuerza neta es cero</Txt>
    </g>
  );
};

const anillo: Scene = () => (
  <g>
    <ellipse cx={360} cy={360} rx={150} ry={48} fill="none" stroke={pos} strokeWidth={8} />
    {Array.from({ length: 8 }).map((_, i) => {
      const a = (i / 8) * Math.PI * 2;
      return <circle key={i} cx={360 + 150 * Math.cos(a)} cy={360 + 48 * Math.sin(a)} r={8} fill={pos} />;
    })}
    <line x1={360} y1={360} x2={760} y2={360} stroke={dim} strokeDasharray="6 8" />
    <circle cx={620} cy={360} r={8} fill={gold} />
    <Arrow x1={620} y1={360} x2={620} y2={230} />
    <Txt x={680} y={250}>Ez</Txt>
    <Txt x={450} y={560}>en el eje, las componentes radiales se cancelan</Txt>
  </g>
);

const linea: Scene = () => (
  <g>
    <line x1={450} y1={80} x2={450} y2={620} stroke={pos} strokeWidth={8} />
    {[-1, 1].map((s) =>
      [160, 280, 400, 520].map((y) => <Arrow key={`${s}${y}`} x1={450 + s * 30} y1={y} x2={450 + s * 160} y2={y} color={gold} />),
    )}
    <Txt x={450} y={680}>línea infinita: E = λ / (2 π ε0 r), radial</Txt>
  </g>
);

const placas: Scene = (f) => {
  const x = 180 + Math.min(1, f / 150) * 460;
  return (
    <g>
      <rect x={120} y={160} width={28} height={420} rx={6} fill={neg} />
      <rect x={760} y={160} width={28} height={420} rx={6} fill={pos} />
      <Txt x={134} y={140}>−</Txt>
      <Txt x={774} y={140}>+</Txt>
      {Array.from({ length: 5 }).map((_, i) => (
        <Arrow key={i} x1={220} y1={220 + i * 80} x2={340} y2={220 + i * 80} color="rgba(228,192,122,0.7)" />
      ))}
      <circle cx={x} cy={380} r={14} fill={neg} />
      <Txt x={450} y={660}>el electrón acelera hacia la placa positiva, en contra de E</Txt>
    </g>
  );
};

const torsion: Scene = (f) => dipolo(f);

const flujo: Scene = (f) => (
  <g>
    <polygon points="250,180 650,180 720,460 180,460" fill="rgba(127,200,255,0.08)" stroke={neg} strokeWidth={3} />
    {Array.from({ length: 6 }).map((_, i) => (
      <Arrow key={i} x1={220 + i * 80} y1={80 + (f % 40)} x2={240 + i * 80} y2={200 + (f % 40)} color={gold} />
    ))}
    <Txt x={450} y={560}>Φ = ∮ E · dA</Txt>
    <Txt x={450} y={620} fill={dim}>dA sale del volumen cerrado</Txt>
  </g>
);

const gauss: Scene = () => (
  <g>
    <circle cx={450} cy={340} r={150} fill="rgba(255,177,90,0.12)" stroke={pos} strokeWidth={3} />
    <circle cx={450} cy={340} r={8} fill={pos} />
    <circle cx={450} cy={340} r={230} fill="none" stroke={gold} strokeWidth={3} strokeDasharray="8 8" />
    <Arrow x1={680} y1={340} x2={820} y2={340} />
    <Txt x={450} y={80}>fuera: como una carga puntual</Txt>
    <Txt x={450} y={660}>dentro de la esfera uniforme, E crece lineal con r</Txt>
  </g>
);

const conductor: Scene = () => (
  <g>
    <circle cx={450} cy={340} r={180} fill="rgba(126,200,255,0.15)" stroke={neg} strokeWidth={28} />
    <circle cx={450} cy={340} r={80} fill="#0c1826" stroke={dim} />
    <Txt x={450} y={348}>E = 0</Txt>
    {Array.from({ length: 10 }).map((_, i) => {
      const a = (i / 10) * Math.PI * 2;
      return <circle key={i} cx={450 + 180 * Math.cos(a)} cy={340 + 180 * Math.sin(a)} r={7} fill={pos} />;
    })}
    <Arrow x1={650} y1={200} x2={760} y2={120} />
    <Txt x={450} y={640}>el exceso de carga vive en la superficie exterior</Txt>
  </g>
);

const lamina: Scene = () => (
  <g>
    <rect x={160} y={330} width={580} height={18} fill={pos} />
    <rect x={360} y={230} width={180} height={220} fill="none" stroke={gold} strokeDasharray="7 7" />
    <Arrow x1={450} y1={300} x2={450} y2={150} />
    <Arrow x1={450} y1={380} x2={450} y2={530} />
    <Txt x={450} y={620}>lámina infinita no conductora: E = σ / (2 ε0)</Txt>
  </g>
);

const cilindro: Scene = () => (
  <g>
    <rect x={390} y={80} width={120} height={560} rx={40} fill="rgba(255,177,90,0.15)" stroke={pos} />
    <ellipse cx={450} cy={360} rx={200} ry={70} fill="none" stroke={gold} strokeDasharray="7 7" />
    <Arrow x1={650} y1={360} x2={800} y2={360} />
    <Txt x={450} y={680}>simetría cilíndrica: E radial y constante en la tapa curva</Txt>
  </g>
);

const potencial: Scene = () => (
  <g>
    <Charge x={450} y={340} sign="+" />
    {[80, 140, 210, 280].map((r, i) => (
      <g key={r}>
        <circle cx={450} cy={340} r={r} fill="none" stroke={gold} strokeOpacity={0.8 - i * 0.15} />
        <Txt x={450 + r} y={330} size={18} fill={dim}>{`V${i + 1}`}</Txt>
      </g>
    ))}
    <Txt x={450} y={80}>V = k q / r , cero en el infinito</Txt>
  </g>
);

const equipot: Scene = () => (
  <g>
    {[0, 1, 2, 3].map((i) => (
      <path key={i} d={`M 120 ${180 + i * 110} Q 450 ${120 + i * 110}, 780 ${180 + i * 110}`} fill="none" stroke={neg} strokeWidth={2} />
    ))}
    {[200, 360, 520, 680].map((x) => (
      <Arrow key={x} x1={x} y1={200} x2={x} y2={430} color={gold} />
    ))}
    <Txt x={450} y={640}>E cruza las equipotenciales en perpendicular, hacia donde V baja</Txt>
  </g>
);

const gradiente: Scene = () => {
  const pts = Array.from({ length: 40 }, (_, i) => {
    const x = i / 39;
    return `${140 + x * 620},${520 - x * x * 360}`;
  }).join(" ");
  return (
    <g>
      <line x1={140} y1={540} x2={780} y2={540} stroke={dim} />
      <polyline points={pts} fill="none" stroke={neg} strokeWidth={4} />
      <circle cx={450} cy={520 - 0.5 * 0.5 * 360} r={7} fill={gold} />
      <Arrow x1={450} y1={430} x2={330} y2={430} />
      <Txt x={450} y={90}>V = a x²  ⇒  Ex = − dV/dx</Txt>
      <Txt x={450} y={640}>el campo apunta hacia donde el potencial disminuye</Txt>
    </g>
  );
};

const esferas: Scene = () => (
  <g>
    <circle cx={250} cy={360} r={50} fill="rgba(255,177,90,0.2)" stroke={pos} strokeWidth={4} />
    <circle cx={650} cy={360} r={120} fill="rgba(255,177,90,0.12)" stroke={pos} strokeWidth={4} />
    <line x1={300} y1={360} x2={530} y2={360} stroke={ink} strokeWidth={3} />
    <Txt x={250} y={250}>R pequeño</Txt>
    <Txt x={650} y={200}>R grande</Txt>
    <Txt x={250} y={470} size={20}>más σ, más E</Txt>
    <Txt x={650} y={530} size={20}>más carga, menos σ</Txt>
    <Txt x={450} y={650}>al conectarlas, V es el mismo y q ∝ R</Txt>
  </g>
);

const capacitor: Scene = () => (
  <g>
    <rect x={300} y={140} width={36} height={420} fill={pos} />
    <rect x={560} y={140} width={36} height={420} fill={neg} />
    {Array.from({ length: 6 }).map((_, i) => (
      <Arrow key={i} x1={360} y1={190 + i * 60} x2={500} y2={190 + i * 60} color={gold} />
    ))}
    <Txt x={318} y={120}>+q</Txt>
    <Txt x={578} y={120}>−q</Txt>
    <Txt x={450} y={640}>C = q / V = ε0 A / d</Txt>
  </g>
);

const redC: Scene = () => (
  <g>
    <line x1={90} y1={180} x2={90} y2={560} stroke={ink} strokeWidth={3} />
    <line x1={300} y1={180} x2={300} y2={560} stroke={ink} strokeWidth={3} />
    <line x1={90} y1={250} x2={150} y2={250} stroke={ink} strokeWidth={3} />
    <rect x={150} y={200} width={16} height={100} fill={ink} />
    <rect x={190} y={200} width={16} height={100} fill={ink} />
    <line x1={206} y1={250} x2={300} y2={250} stroke={ink} strokeWidth={3} />
    <line x1={90} y1={470} x2={150} y2={470} stroke={ink} strokeWidth={3} />
    <rect x={150} y={420} width={16} height={100} fill={ink} />
    <rect x={190} y={420} width={16} height={100} fill={ink} />
    <line x1={206} y1={470} x2={300} y2={470} stroke={ink} strokeWidth={3} />
    <line x1={300} y1={360} x2={430} y2={360} stroke={ink} strokeWidth={3} />
    <rect x={430} y={280} width={16} height={160} fill={ink} />
    <rect x={480} y={280} width={16} height={160} fill={ink} />
    <line x1={496} y1={360} x2={620} y2={360} stroke={ink} strokeWidth={3} />
    <Txt x={180} y={160}>C1 arriba, C2 abajo: paralelo</Txt>
    <Txt x={500} y={250}>C3 en serie</Txt>
    <Txt x={700} y={368} anchor="start" size={22}>misma q</Txt>
  </g>
);

const energia: Scene = (f) => (
  <g>
    <rect x={280} y={150} width={30} height={400} fill={pos} />
    <rect x={590} y={150} width={30} height={400} fill={neg} />
    <rect x={310} y={150} width={280} height={400} fill={`rgba(228,192,122,${0.12 + 0.08 * Math.sin(f / 10)})`} />
    <Txt x={450} y={360} size={32}>u = ½ ε0 E²</Txt>
    <Txt x={450} y={640}>la energía está en el campo, no “dentro” de las placas</Txt>
  </g>
);

const dielectrico: Scene = (f) => {
  const ang = 70 * Math.exp(-f / 70);
  return (
    <g>
      <rect x={160} y={160} width={24} height={400} fill={pos} />
      <rect x={720} y={160} width={24} height={400} fill={neg} />
      {Array.from({ length: 12 }).map((_, i) => {
        const x = 280 + (i % 4) * 110;
        const y = 240 + Math.floor(i / 4) * 120;
        const a = (ang * Math.PI) / 180;
        return (
          <g key={i}>
            <line x1={x - 24 * Math.cos(a)} y1={y + 24 * Math.sin(a)} x2={x + 24 * Math.cos(a)} y2={y - 24 * Math.sin(a)} stroke={mint} strokeWidth={4} />
            <circle cx={x + 24 * Math.cos(a)} cy={y - 24 * Math.sin(a)} r={6} fill={pos} />
            <circle cx={x - 24 * Math.cos(a)} cy={y + 24 * Math.sin(a)} r={6} fill={neg} />
          </g>
        );
      })}
      <Txt x={450} y={640}>los dipolos se alinean y bajan el campo neto: C = κ C0</Txt>
    </g>
  );
};

const coaxial: Scene = () => (
  <g>
    <circle cx={450} cy={340} r={70} fill="none" stroke={pos} strokeWidth={16} />
    <circle cx={450} cy={340} r={180} fill="none" stroke={neg} strokeWidth={16} />
    <Arrow x1={530} y1={340} x2={610} y2={340} />
    <Txt x={450} y={80}>a</Txt>
    <Txt x={450} y={140}>b</Txt>
    <Txt x={450} y={620}>C = 2 π ε0 L / ln(b/a)</Txt>
  </g>
);

const deriva: Scene = (f) => (
  <g>
    {Array.from({ length: 18 }).map((_, i) => (
      <circle key={i} cx={140 + (i % 6) * 110} cy={160 + Math.floor(i / 6) * 150} r={16} fill="rgba(255,177,90,0.35)" />
    ))}
    {Array.from({ length: 7 }).map((_, i) => {
      const x = 100 + ((f * 1.4 + i * 100) % 740);
      const y = 200 + (i % 3) * 140 + 18 * Math.sin(f / 6 + i);
      return <circle key={i} cx={x} cy={y} r={7} fill={neg} />;
    })}
    <Arrow x1={120} y1={660} x2={320} y2={660} color={mint} />
    <Txt x={420} y={668} anchor="start">arrastre lento, vd</Txt>
  </g>
);

const ohm: Scene = (f) => <Chart frame={f} fn={(x) => 0.1 + 0.8 * x} title="Material óhmico" xlabel="V" ylabel="i" />;

const rhoT: Scene = (f) => <Chart frame={f} fn={(x) => 0.25 + 0.6 * x} title="ρ crece con T en un metal" xlabel="T" ylabel="ρ" color={pos} />;

const joule: Scene = (f) => {
  const hot = 0.3 + 0.7 * Math.min(1, f / 120);
  return (
    <g>
      <path d="M 180 360 l 40 -50 l 50 100 l 50 -100 l 50 100 l 50 -100 l 50 100 l 40 -50" fill="none" stroke={`rgb(${180 + 75 * hot},${180 - 80 * hot},${140 - 80 * hot})`} strokeWidth={8} />
      <Txt x={450} y={180} size={30}>P = i V = i² R = V² / R</Txt>
      <Txt x={450} y={560}>en el resistor, esa potencia se vuelve energía interna</Txt>
    </g>
  );
};

const bateria: Scene = (f) => {
  const dots = [0, 1, 2, 3].map((i) => (f * 3 + i * 160) % 640);
  return (
    <g>
      <rect x={80} y={250} width={200} height={220} rx={16} fill="none" stroke={gold} strokeWidth={3} />
      <line x1={150} y1={300} x2={210} y2={300} stroke={ink} strokeWidth={6} />
      <line x1={168} y1={340} x2={192} y2={340} stroke={ink} strokeWidth={6} />
      <Txt x={180} y={420}>ε , r</Txt>
      <line x1={280} y1={360} x2={620} y2={360} stroke={ink} strokeWidth={3} />
      <rect x={620} y={300} width={120} height={120} rx={8} fill="none" stroke={mint} />
      <Txt x={680} y={370}>R</Txt>
      {dots.map((x, i) => (
        <circle key={i} cx={280 + x * 0.5} cy={360} r={6} fill={gold} />
      ))}
      <Txt x={450} y={560}>V terminal = ε − i r</Txt>
    </g>
  );
};

const redR: Scene = () => (
  <g>
    <line x1={120} y1={220} x2={780} y2={220} stroke={ink} strokeWidth={3} />
    <line x1={120} y1={520} x2={780} y2={520} stroke={ink} strokeWidth={3} />
    <rect x={250} y={300} width={90} height={36} fill="none" stroke={gold} />
    <rect x={250} y={420} width={90} height={36} fill="none" stroke={gold} />
    <line x1={295} y1={220} x2={295} y2={300} stroke={ink} strokeWidth={3} />
    <line x1={295} y1={336} x2={295} y2={420} stroke={ink} strokeWidth={3} />
    <line x1={295} y1={456} x2={295} y2={520} stroke={ink} strokeWidth={3} />
    <rect x={560} y={250} width={36} height={90} fill="none" stroke={mint} />
    <line x1={578} y1={220} x2={578} y2={250} stroke={ink} strokeWidth={3} />
    <line x1={578} y1={340} x2={578} y2={520} stroke={ink} strokeWidth={3} />
    <Txt x={295} y={180}>R1 ∥ R2</Txt>
    <Txt x={650} y={300}>R3 en serie</Txt>
  </g>
);

const kirchhoff: Scene = () => (
  <g>
    <rect x={80} y={140} width={740} height={420} fill="none" stroke={ink} strokeWidth={3} />
    <line x1={450} y1={140} x2={450} y2={560} stroke={ink} strokeWidth={3} />
    <line x1={150} y1={250} x2={210} y2={250} stroke={gold} strokeWidth={6} />
    <line x1={168} y1={290} x2={192} y2={290} stroke={gold} strokeWidth={6} />
    <line x1={690} y1={250} x2={750} y2={250} stroke={pos} strokeWidth={6} />
    <line x1={708} y1={290} x2={732} y2={290} stroke={pos} strokeWidth={6} />
    <Txt x={180} y={220}>16 V</Txt>
    <Txt x={720} y={220}>6 V</Txt>
    <Txt x={260} y={120}>2 Ω · I1 = 3 A →</Txt>
    <Txt x={640} y={120}>4 Ω · I2 = 1 A →</Txt>
    <Txt x={450} y={360}>5 Ω</Txt>
    <Txt x={450} y={640}>en el centro bajan 2 A</Txt>
  </g>
);

const curve = (f: number, decay: boolean, title: string) => (
  <g>
    <Chart frame={f} fn={(x) => (decay ? Math.exp(-3.2 * x) : 1 - Math.exp(-3.2 * x))} title={title} xlabel="t" ylabel={decay ? "q" : "q"} color={decay ? pos : mint} />
  </g>
);

const rc: Scene = (f) => curve(f, false, "Carga: q = Cε (1 − e^{−t/RC})");
const descarga: Scene = (f) => curve(f, true, "Descarga: q = q0 e^{−t/RC}");

const lorentz: Scene = (f) => {
  const a = (f / 30) % (Math.PI * 2);
  const cx = 450;
  const cy = 360;
  const R = 160;
  return (
    <g>
      {Array.from({ length: 12 }).map((_, i) => (
        <Txt key={i} x={140 + (i % 4) * 200} y={120 + Math.floor(i / 4) * 200} size={22} fill={dim}>×</Txt>
      ))}
      <circle cx={cx} cy={cy} r={R} fill="none" stroke="rgba(228,192,122,0.35)" strokeWidth={2} />
      <circle cx={cx + R * Math.cos(a)} cy={cy + R * Math.sin(a)} r={12} fill={neg} />
      <Arrow x1={cx + R * Math.cos(a)} y1={cy + R * Math.sin(a)} x2={cx + (R - 70) * Math.cos(a)} y2={cy + (R - 70) * Math.sin(a)} color={mint} />
      <Txt x={450} y={660}>B entra a la página · F es centrípeta y no hace trabajo</Txt>
    </g>
  );
};

const ciclotron: Scene = (f) => (
  <g>
    {lorentz(f)}
    <Txt x={450} y={80}>r = mv / (|q| B) · f = |q| B / (2 π m)</Txt>
  </g>
);

const selector: Scene = () => (
  <g>
    <rect x={120} y={180} width={660} height={16} fill={pos} />
    <rect x={120} y={520} width={660} height={16} fill={neg} />
    <Arrow x1={450} y1={220} x2={450} y2={360} color={gold} />
    <Txt x={500} y={300}>E</Txt>
    <Txt x={200} y={360} size={28}>× B</Txt>
    <Arrow x1={250} y1={360} x2={620} y2={360} color={mint} sw={6} />
    <Txt x={450} y={640}>pasa derecho si v = E / B</Txt>
  </g>
);

const hall: Scene = () => (
  <g>
    <rect x={180} y={250} width={540} height={180} rx={12} fill="rgba(126,200,255,0.12)" stroke={neg} />
    <Arrow x1={220} y1={340} x2={620} y2={340} color={gold} />
    <Txt x={450} y={220}>i →</Txt>
    <Txt x={450} y={480}>B ⊗</Txt>
    <Txt x={160} y={300}>+</Txt>
    <Txt x={160} y={420}>−</Txt>
    <Txt x={450} y={620}>el signo de VH dice si los portadores son + o −</Txt>
  </g>
);

const espira: Scene = (f) => {
  const tilt = 30 + 20 * Math.sin(f / 20);
  return (
    <g>
      <Arrow x1={80} y1={360} x2={250} y2={360} />
      <Txt x={160} y={330}>B</Txt>
      <polygon points={`${450},${260 + tilt} ${650},${300} ${560},${500} ${360},${450 - tilt / 2}`} fill="rgba(155,231,196,0.12)" stroke={mint} strokeWidth={4} />
      <Txt x={500} y={390}>N espiras</Txt>
      <Txt x={450} y={640}>τ = μ × B , con μ = N i A</Txt>
    </g>
  );
};

const biot: Scene = (f) => (
  <g>
    <line x1={450} y1={40} x2={450} y2={700} stroke={pos} strokeWidth={10} />
    <circle cx={450} cy={80} r={16} fill={pos} />
    <Txt x={450} y={86} size={18} fill="#102033">i</Txt>
    {[80, 140, 210].map((r) => (
      <circle key={r} cx={450} cy={360} r={r} fill="none" stroke={gold} strokeWidth={3} strokeDasharray="14 10" strokeDashoffset={-f} />
    ))}
      <Txt x={450} y={680}>B = μ0 i / (2 π R), círculos alrededor del cable</Txt>
  </g>
);

const espiraCentro: Scene = () => (
  <g>
    <circle cx={450} cy={340} r={160} fill="none" stroke={pos} strokeWidth={8} />
    <Arrow x1={450} y1={340} x2={450} y2={120} color={gold} sw={6} />
    <Txt x={500} y={200}>B</Txt>
    <Txt x={450} y={620}>en el centro: B = μ0 i / (2 R)</Txt>
  </g>
);

const cables: Scene = () => (
  <g>
    <line x1={300} y1={80} x2={300} y2={600} stroke={pos} strokeWidth={8} />
    <line x1={600} y1={80} x2={600} y2={600} stroke={pos} strokeWidth={8} />
    <Arrow x1={300} y1={180} x2={300} y2={80} color={ink} />
    <Arrow x1={600} y1={180} x2={600} y2={80} color={ink} />
    <Arrow x1={340} y1={360} x2={470} y2={360} color={mint} />
    <Arrow x1={560} y1={360} x2={430} y2={360} color={mint} />
    <Txt x={450} y={660}>mismo sentido: se atraen · F/L = μ0 i1 i2 / (2 π d)</Txt>
  </g>
);

const ampere: Scene = () => {
  const pts = Array.from({ length: 42 }, (_, i) => {
    const x = i / 41;
    const y = x < 0.45 ? x / 0.45 : 0.45 / x;
    return `${520 + x * 300},${480 - y * 250}`;
  }).join(" ");
  return (
    <g>
      <circle cx={250} cy={380} r={150} fill="rgba(255,177,90,0.15)" stroke={pos} strokeWidth={4} />
      <circle cx={250} cy={380} r={78} fill="none" stroke={gold} strokeDasharray="6 6" />
      <Txt x={250} y={160}>curva amperiana</Txt>
      <line x1={520} y1={480} x2={830} y2={480} stroke={dim} />
      <line x1={520} y1={480} x2={520} y2={180} stroke={dim} />
      <polyline points={pts} fill="none" stroke={gold} strokeWidth={4} />
      <Txt x={680} y={140}>B crece dentro y cae fuera</Txt>
      <Txt x={450} y={680}>dentro: B ∝ r   ·   fuera: B ∝ 1/r</Txt>
    </g>
  );
};

const solenoide: Scene = () => (
  <g>
    {Array.from({ length: 8 }).map((_, i) => (
      <ellipse key={i} cx={160 + i * 80} cy={300} rx={28} ry={90} fill="none" stroke={pos} strokeWidth={4} />
    ))}
    {Array.from({ length: 4 }).map((_, i) => (
      <Arrow key={i} x1={180 + i * 140} y1={300} x2={280 + i * 140} y2={300} color={gold} />
    ))}
    <Txt x={450} y={520}>dentro: B = μ0 n i uniforme</Txt>
    <Txt x={450} y={580} fill={dim}>afuera, en el solenoide ideal, B = 0</Txt>
  </g>
);

const toroide: Scene = () => {
  const turns = Array.from({ length: 16 }, (_, i) => {
    const a = (i / 16) * Math.PI * 2;
    return { x: 450 + 170 * Math.cos(a), y: 360 + 170 * Math.sin(a), a };
  });
  return (
    <g>
      <circle cx={450} cy={360} r={230} fill="none" stroke="rgba(255,177,90,0.3)" />
      <circle cx={450} cy={360} r={110} fill="none" stroke="rgba(255,177,90,0.3)" />
      {turns.map((t, i) => (
        <line key={i} x1={t.x - 18 * Math.cos(t.a)} y1={t.y - 18 * Math.sin(t.a)} x2={t.x + 18 * Math.cos(t.a)} y2={t.y + 18 * Math.sin(t.a)} stroke={pos} strokeWidth={4} />
      ))}
      <Txt x={450} y={366}>B = μ0 N i / (2 π r)</Txt>
    </g>
  );
};

const scenes: Record<string, Scene> = {
  signos, materiales, coulomb, superposicion, cuantos, atomo, contacto, parAtrae,
  campo, lineas, dipolo, anillo, linea, placas, torsion,
  flujo, gauss, conductor, lamina, cilindro,
  potencial, equipot, gradiente, esferas,
  capacitor, redC, energia, dielectrico, coaxial,
  deriva, ohm, rhoT, joule,
  bateria, redR, kirchhoff, rc, descarga,
  lorentz, ciclotron, selector, hall, espira,
  biot, espiraCentro, cables, ampere, solenoide, toroide,
};

export const DIAGRAM_NAMES = Object.keys(scenes);

export const Diagram: React.FC<{ name: string; frame: number }> = ({ name, frame }) => {
  const scene = scenes[name] ?? signos;
  return (
    <svg viewBox="0 0 900 740" width="100%" height="100%">
      <rect width="900" height="740" fill="#0c1826" />
      {scene(frame)}
      {scenes[name] ? null : <Txt x={450} y={700}>{name}</Txt>}
    </svg>
  );
};
