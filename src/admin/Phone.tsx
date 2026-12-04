import React from "react";
import type { Pantalla } from "./guion";

const ink = "#2B1B15";
const red = "#BE1A3E";
const cream = "#FBF6EE";
const bg = "#F4EEE6";
const line = "#EADFD0";
const muted = "#7D6B62";
const green = "#16803F";

const Hi: React.FC<{ id: string; foco?: string; children: React.ReactNode; radius?: number }> = ({ id, foco, children, radius = 16 }) => {
  const on = foco === id;
  return (
    <div style={{ position: "relative", borderRadius: radius, outline: on ? "3px solid #F2A93B" : "3px solid transparent", outlineOffset: 3 }}>
      {children}
    </div>
  );
};

const Top: React.FC<{ titulo: string }> = ({ titulo }) => (
  <div style={{ background: ink, color: "#fff", display: "flex", alignItems: "center", gap: 12, padding: "16px 16px 14px" }}>
    <div style={{ width: 36, height: 36, borderRadius: 18, background: "#fff", color: red, display: "grid", placeItems: "center", fontFamily: "Fredoka, Inter, sans-serif", fontWeight: 700 }}>14</div>
    <div style={{ lineHeight: 1.15 }}>
      <div style={{ fontSize: 11, letterSpacing: 1.2, opacity: 0.7 }}>LA ROUTE 14</div>
      <b style={{ fontFamily: "Fredoka, Inter, sans-serif", fontSize: 20 }}>{titulo}</b>
    </div>
  </div>
);

const icono: Record<string, string> = {
  Inicio: "M4 11 L12 4 L20 11 V20 H14 V14 H10 V20 H4 Z",
  Menú: "M4 7 H20 M4 12 H20 M4 17 H14",
  Pedidos: "M6 6 H18 V18 H6 Z M9 10 H15 M9 14 H13",
  Sellos: "M12 4 L14.5 9.5 L20 10 L16 14.2 L17.2 20 L12 17 L6.8 20 L8 14.2 L4 10 L9.5 9.5 Z",
  Más: "M6 6 H10 V10 H6 Z M14 6 H18 V10 H14 Z M6 14 H10 V18 H6 Z M14 14 H18 V18 H14 Z",
};

const Tabs: React.FC<{ activo: string; foco?: string }> = ({ activo, foco }) => {
  const items = ["Inicio", "Menú", "Pedidos", "Sellos", "Más"];
  return (
    <Hi id="tabs" foco={foco} radius={0}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", background: "#fff", borderTop: `1px solid ${line}`, padding: "8px 0 10px" }}>
        {items.map((nombre) => {
          const centro = nombre === "Pedidos";
          const on = nombre === activo;
          return (
            <div key={nombre} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3, color: on ? ink : muted, fontSize: 13, fontWeight: 700 }}>
              <div style={{ width: centro ? 48 : 28, height: centro ? 48 : 28, marginTop: centro ? -20 : 0, borderRadius: centro ? 24 : 8, background: centro ? red : on ? "#F1E6D8" : "transparent", color: centro ? "#fff" : ink, display: "grid", placeItems: "center", border: centro ? "4px solid #F4EEE6" : "0" }}>
                <svg width={centro ? 18 : 16} height={centro ? 18 : 16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path d={icono[nombre]} />
                </svg>
              </div>
              <span>{nombre}</span>
            </div>
          );
        })}
      </div>
    </Hi>
  );
};

const Shell: React.FC<{ titulo: string; activo: string; foco?: string; children: React.ReactNode }> = ({ titulo, activo, foco, children }) => (
  <div style={{ height: "100%", background: bg, display: "flex", flexDirection: "column", fontFamily: "DM Sans, Inter, sans-serif", color: ink }}>
    <Top titulo={titulo} />
    <div style={{ flex: 1, overflow: "hidden", padding: 16 }}>{children}</div>
    <Tabs activo={activo} foco={foco} />
  </div>
);

const Entrar: React.FC<{ foco?: string }> = ({ foco }) => (
  <div style={{ height: "100%", background: bg, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "DM Sans, Inter, sans-serif", padding: 28 }}>
    <div style={{ width: "100%", background: "#fff", borderRadius: 24, padding: 28, boxShadow: "0 10px 30px -12px rgba(60,20,20,.25)", textAlign: "center" }}>
      <div style={{ width: 72, height: 72, borderRadius: 36, background: red, color: "#fff", margin: "0 auto 12px", display: "grid", placeItems: "center", fontFamily: "Fredoka, Inter, sans-serif", fontSize: 28 }}>14</div>
      <Hi id="titulo" foco={foco}>
        <h1 style={{ fontFamily: "Fredoka, Inter, sans-serif", fontSize: 32, margin: "8px 0 18px" }}>Panel de administración</h1>
      </Hi>
      <Hi id="google" foco={foco}>
        <div style={{ border: `1.5px solid ${line}`, borderRadius: 999, padding: "12px 16px", fontWeight: 700 }}>Entrar con Google</div>
      </Hi>
      <div style={{ margin: "14px 0", color: muted, fontSize: 14 }}>o con usuario y contraseña</div>
      <Hi id="pass" foco={foco}>
        <div style={{ textAlign: "left", display: "grid", gap: 8 }}>
          <div style={{ background: cream, borderRadius: 12, padding: "10px 12px", color: muted }}>Usuario</div>
          <div style={{ background: cream, borderRadius: 12, padding: "10px 12px", color: muted }}>Contraseña</div>
          <div style={{ background: red, color: "#fff", borderRadius: 999, padding: "12px", textAlign: "center", fontWeight: 700 }}>Entrar</div>
        </div>
      </Hi>
      <div style={{ marginTop: 14, color: muted, fontSize: 14 }}>← Volver al sitio</div>
    </div>
  </div>
);

const Inicio: React.FC<{ foco?: string }> = ({ foco }) => (
  <Shell titulo="Inicio" activo="Inicio" foco={foco}>
    <Hi id="kpis" foco={foco}>
      <div style={{ background: "linear-gradient(135deg,#2B1B15,#5A1626)", color: "#fff", borderRadius: 22, padding: 16 }}>
        <div style={{ fontFamily: "Fredoka, Inter, sans-serif", fontSize: 28 }}>Buen día</div>
        <div style={{ opacity: 0.85, marginBottom: 12 }}>Así va la mañana</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8 }}>
          {[["4", "pedidos"], ["2", "pendientes"], ["7", "sellos"]].map(([n, l]) => (
            <div key={l} style={{ background: "rgba(255,255,255,.1)", borderRadius: 14, textAlign: "center", padding: "8px 4px" }}>
              <b style={{ fontFamily: "Fredoka, Inter, sans-serif", fontSize: 30, display: "block" }}>{n}</b>
              <span style={{ fontSize: 13, opacity: 0.8 }}>{l}</span>
            </div>
          ))}
        </div>
      </div>
    </Hi>
    <div style={{ marginTop: 12, background: "#fff", borderRadius: 16, padding: 12 }}>
      <b style={{ color: red }}>Buscar sello</b>
      <div style={{ marginTop: 8, background: cream, borderRadius: 12, padding: 10, color: muted }}>Nombre del cliente</div>
    </div>
    <div style={{ marginTop: 12, background: "#fff", borderRadius: 16, padding: 12 }}>
      <div style={{ display: "flex", justifyContent: "space-between" }}><b>Pedido de Luis</b><span style={{ color: muted }}>hace 12 min</span></div>
      <div style={{ marginTop: 6 }}>1 desayuno · 1 café</div>
    </div>
    <Hi id="mas" foco={foco}>
      <div style={{ marginTop: 12, background: "#fff", borderRadius: 16, padding: 12, fontWeight: 700 }}>Más: horario, galería, gráficas, historial, papelera</div>
    </Hi>
    <Hi id="salir" foco={foco}>
      <div style={{ marginTop: 12, color: red, fontWeight: 700 }}>Cerrar sesión</div>
    </Hi>
  </Shell>
);

const Pedido: React.FC<{ foco?: string }> = ({ foco }) => (
  <Shell titulo="Pedidos" activo="Pedidos" foco={foco}>
    <Hi id="filtros" foco={foco}>
      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        {["Pendientes", "Confirmados", "No recogidos"].map((f, i) => (
          <div key={f} style={{ background: i === 2 ? "#FDE7DD" : "#fff", color: i === 2 ? "#9A3F17" : ink, borderRadius: 99, padding: "6px 10px", fontSize: 13, fontWeight: 700 }}>{f}</div>
        ))}
      </div>
    </Hi>
    <Hi id="tarjeta" foco={foco}>
      <div style={{ background: "#fff", borderRadius: 18, padding: 14, boxShadow: "0 2px 0 #EADFD0" }}>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <b>Ana García</b>
          <span style={{ background: "#FFF1D6", color: "#8A5A00", borderRadius: 99, padding: "2px 8px", fontSize: 13 }}>hace 4 min</span>
        </div>
        <div style={{ margin: "8px 0" }}>1 baguette de pollo · 1 rol de canela</div>
        <Hi id="cuando" foco={foco}><div style={{ color: "#1D4F91", fontWeight: 700, marginBottom: 8 }}>Para hoy, 1:30 pm</div></Hi>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <b>$128</b>
          <Hi id="estado" foco={foco}><div style={{ background: red, color: "#fff", borderRadius: 999, padding: "8px 12px", fontWeight: 700 }}>Confirmar</div></Hi>
        </div>
      </div>
    </Hi>
    <div style={{ background: "#fff", borderRadius: 18, padding: 14, marginTop: 10 }}>
      <div style={{ display: "flex", justifyContent: "space-between" }}><b>Luis Mora</b><span style={{ color: muted }}>hace 18 min</span></div>
      <div style={{ marginTop: 6 }}>1 desayuno completo</div>
      <div style={{ marginTop: 8, color: green, fontWeight: 700 }}>Confirmado · listo 10:40</div>
    </div>
  </Shell>
);

const Menu: React.FC<{ foco?: string }> = ({ foco }) => (
  <Shell titulo="Menú" activo="Menú" foco={foco}>
    <Hi id="cat" foco={foco}><div style={{ fontFamily: "Fredoka, Inter, sans-serif", fontSize: 24, marginBottom: 8 }}>Baguettes</div></Hi>
    <Hi id="item" foco={foco}>
      <div style={{ background: "#fff", borderRadius: 16, padding: 12 }}>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <div style={{ width: 48, height: 48, borderRadius: 10, background: "#F3E8D6" }} />
          <b style={{ flex: 1 }}>Baguette de pollo</b>
        </div>
        <div style={{ display: "flex", gap: 10, marginTop: 10, alignItems: "center" }}>
          <Hi id="precio" foco={foco}>
            <div style={{ display: "flex", alignItems: "center", background: cream, border: `1.5px solid ${line}`, borderRadius: 8, padding: "6px 8px", width: 110 }}>
              <span style={{ color: muted }}>$</span><b style={{ marginLeft: 4 }}>65</b>
            </div>
          </Hi>
          <Hi id="switch" foco={foco}>
            <div style={{ width: 44, height: 26, borderRadius: 99, background: green, position: "relative" }}>
              <div style={{ width: 20, height: 20, borderRadius: 10, background: "#fff", position: "absolute", top: 3, right: 3 }} />
            </div>
          </Hi>
          <Hi id="borrar" foco={foco}><div style={{ marginLeft: "auto", color: red, fontWeight: 700 }}>Borrar</div></Hi>
        </div>
      </div>
    </Hi>
    {[["Baguette de jamón", "70", true], ["Baguette de atún", "68", false]].map(([nombre, precio, on]) => (
      <div key={String(nombre)} style={{ background: "#fff", borderRadius: 16, padding: 12, marginTop: 8, display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ width: 40, height: 40, borderRadius: 10, background: "#F3E8D6" }} />
        <b style={{ flex: 1 }}>{nombre}</b>
        <span>${precio}</span>
        <div style={{ width: 36, height: 22, borderRadius: 99, background: on ? green : "#D9D0C6", position: "relative" }}>
          <div style={{ width: 16, height: 16, borderRadius: 8, background: "#fff", position: "absolute", top: 3, [on ? "right" : "left"]: 3 }} />
        </div>
      </div>
    ))}
    <div style={{ fontFamily: "Fredoka, Inter, sans-serif", fontSize: 22, margin: "14px 0 8px" }}>Desayunos</div>
    <div style={{ background: "#fff", borderRadius: 16, padding: 12, display: "flex", justifyContent: "space-between" }}>
      <b>Desayuno completo</b><b>$95</b>
    </div>
  </Shell>
);

const Opciones: React.FC<{ foco?: string }> = ({ foco }) => (
  <Shell titulo="Opciones" activo="Menú" foco={foco}>
    <div style={{ fontFamily: "Fredoka, Inter, sans-serif", fontSize: 24, marginBottom: 8 }}>Desayuno completo</div>
    <Hi id="opciones" foco={foco}>
      <div style={{ background: cream, border: `1.5px dashed ${line}`, borderRadius: 14, padding: 12 }}>
        <b>A elegir</b>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 8 }}>
          {["Huevos divorciados", "Huevos rancheros", "Hotcakes", "Chilaquiles"].map((o) => (
            <span key={o} style={{ background: "#FBE7EB", color: "#97102F", borderRadius: 99, padding: "6px 10px", fontWeight: 700, fontSize: 14 }}>{o}</span>
          ))}
        </div>
      </div>
    </Hi>
  </Shell>
);

const Horario: React.FC<{ foco?: string }> = ({ foco }) => (
  <Shell titulo="Horario" activo="Más" foco={foco}>
    <Hi id="lista" foco={foco}>
      <div style={{ display: "grid", gap: 10 }}>
        <Hi id="horas" foco={foco}>
          <div style={{ background: "#fff", borderRadius: 16, padding: 12 }}>
            <b>Lunes</b>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 8 }}>
              <div><small style={{ color: muted }}>ABRE</small><div style={{ border: `1.5px solid ${line}`, borderRadius: 10, padding: 8 }}>9:00</div></div>
              <div><small style={{ color: muted }}>CIERRA</small><div style={{ border: `1.5px solid ${line}`, borderRadius: 10, padding: 8 }}>5:00</div></div>
            </div>
          </div>
        </Hi>
        <Hi id="cerrado" foco={foco}>
          <div style={{ background: "#fff", borderRadius: 16, padding: 12, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <b>Domingo</b>
              <div style={{ color: muted }}>Cerrado</div>
            </div>
            <div style={{ background: red, color: "#fff", borderRadius: 999, padding: "6px 10px", fontWeight: 700, fontSize: 13 }}>Cerrado</div>
          </div>
        </Hi>
        {[["Martes", "9:00 – 5:00"], ["Miércoles", "9:00 – 5:00"], ["Jueves", "9:00 – 5:00"], ["Viernes", "9:00 – 5:00"], ["Sábado", "9:00 – 3:00"]].map(([d, h]) => (
          <div key={d} style={{ background: "#fff", borderRadius: 14, padding: "10px 12px", display: "flex", justifyContent: "space-between" }}>
            <b>{d}</b><span>{h}</span>
          </div>
        ))}
        <Hi id="guardar" foco={foco}><div style={{ background: red, color: "#fff", borderRadius: 999, textAlign: "center", padding: 12, fontWeight: 700 }}>Guardar horario</div></Hi>
      </div>
    </Hi>
  </Shell>
);

const Sellos: React.FC<{ foco?: string }> = ({ foco }) => (
  <Shell titulo="Sellos" activo="Sellos" foco={foco}>
    <Hi id="buscar" foco={foco}>
      <div style={{ background: "#fff", borderRadius: 18, padding: 12, marginBottom: 12 }}>
        <b style={{ color: red }}>Buscar cliente</b>
        <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
          <div style={{ flex: 1, background: cream, borderRadius: 12, padding: 10 }}>Ana</div>
          <div style={{ background: red, color: "#fff", borderRadius: 12, padding: "10px 14px", fontWeight: 700 }}>Buscar</div>
        </div>
      </div>
    </Hi>
    <Hi id="tarjeta" foco={foco}>
      <div style={{ background: "#fff", borderRadius: 18, padding: 14 }}>
        <b>Ana García</b>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 8, margin: "12px 0" }}>
          {Array.from({ length: 10 }, (_, i) => (
            <div key={i} style={{ height: 36, borderRadius: 10, background: i < 6 ? red : cream, color: i < 6 ? "#fff" : muted, display: "grid", placeItems: "center", fontWeight: 700 }}>{i + 1}</div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <Hi id="sumar" foco={foco}><div style={{ background: green, color: "#fff", borderRadius: 999, padding: "8px 12px", fontWeight: 700 }}>+ 1 sello</div></Hi>
          <Hi id="premio" foco={foco}><div style={{ background: cream, borderRadius: 999, padding: "8px 12px", fontWeight: 700 }}>Canjear</div></Hi>
        </div>
      </div>
    </Hi>
  </Shell>
);

const Galeria: React.FC<{ foco?: string }> = ({ foco }) => (
  <Shell titulo="Galería" activo="Más" foco={foco}>
    <Hi id="archivo" foco={foco}>
      <div style={{ border: `1.5px dashed ${line}`, background: cream, borderRadius: 12, padding: 12, marginBottom: 12 }}>
        <b>Elegir archivo</b>
        <div style={{ color: muted, fontSize: 14 }}>Vista previa antes de guardar</div>
      </div>
    </Hi>
    <Hi id="grid" foco={foco}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
        {["Rol de canela", "Terraza", "Baguette", "Café"].map((f, i) => (
          <div key={f} style={{ background: i === 0 ? "#F3E8D6" : "#fff", borderRadius: 14, minHeight: 110, padding: 8, display: "flex", alignItems: "flex-end", fontWeight: 700 }}>
            {f}
          </div>
        ))}
      </div>
    </Hi>
    <Hi id="quitar" foco={foco}><div style={{ marginTop: 10, color: red, fontWeight: 700 }}>Quitar foto</div></Hi>
  </Shell>
);

const Graficas: React.FC<{ foco?: string }> = ({ foco }) => (
  <Shell titulo="Gráficas" activo="Más" foco={foco}>
    <Hi id="rango" foco={foco}>
      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <div style={{ flex: 1, background: "#fff", borderRadius: 10, padding: 8 }}><small style={{ color: muted }}>DESDE</small><div>1 dic</div></div>
        <div style={{ flex: 1, background: "#fff", borderRadius: 10, padding: 8 }}><small style={{ color: muted }}>HASTA</small><div>hoy</div></div>
      </div>
    </Hi>
    <div style={{ background: "#fff", borderRadius: 16, padding: 12, height: 220, display: "flex", alignItems: "flex-end", gap: 8 }}>
      {[40, 70, 55, 90, 60, 80, 48].map((h, i) => (
        <div key={i} style={{ flex: 1, height: `${h}%`, background: "#2a78d6", borderRadius: "4px 4px 0 0" }} />
      ))}
    </div>
  </Shell>
);

const Historial: React.FC<{ foco?: string }> = ({ foco }) => (
  <Shell titulo="Historial" activo="Más" foco={foco}>
    <Hi id="lista" foco={foco}>
      <div style={{ display: "grid", gap: 8 }}>
        {[
          ["Sello", "Ana García +1", "#FBE7EB", "sello"],
          ["Crear", "Platillo nuevo", "#E9F8EF", "lista"],
          ["Eliminar", "Foto de galería", "#FBE7EB", "lista"],
          ["Restaurar", "Volvió de la papelera", "#E3F0FF", "lista"],
        ].map(([t, d, bgc, id]) => (
          <Hi key={t} id={id} foco={foco}>
            <div style={{ background: "#fff", borderRadius: 12, padding: 10, display: "flex", gap: 10, alignItems: "center" }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: bgc }} />
              <div><b>{t}</b><div style={{ color: muted, fontSize: 13 }}>{d}</div></div>
            </div>
          </Hi>
        ))}
      </div>
    </Hi>
  </Shell>
);

const Papelera: React.FC<{ foco?: string }> = ({ foco }) => (
  <Shell titulo="Papelera" activo="Más" foco={foco}>
    <div style={{ background: "#fff", borderRadius: 16, padding: 14 }}>
      <b>Baguette de atún</b>
      <div style={{ color: muted, margin: "6px 0 12px" }}>Borrado hoy del menú</div>
      <Hi id="restaurar" foco={foco}><div style={{ background: "#1D4F91", color: "#fff", borderRadius: 999, display: "inline-block", padding: "8px 14px", fontWeight: 700 }}>Restaurar</div></Hi>
    </div>
    <div style={{ background: "#fff", borderRadius: 16, padding: 14, marginTop: 10 }}>
      <b>Foto · terraza</b>
      <div style={{ color: muted, marginTop: 4 }}>Borrada de la galería</div>
    </div>
  </Shell>
);

const Escritorio: React.FC<{ foco?: string }> = ({ foco }) => (
  <div style={{ height: "100%", display: "flex", background: bg, fontFamily: "DM Sans, Inter, sans-serif", color: ink }}>
    <div style={{ width: 220, background: ink, color: "#fff", padding: "18px 14px", display: "flex", flexDirection: "column", gap: 6 }}>
      <div style={{ fontFamily: "Fredoka, Inter, sans-serif", fontSize: 22, marginBottom: 8 }}>La Route 14</div>
      {["Inicio", "Pedidos", "Menú", "Horario", "Sellos", "Galería", "Gráficas", "Historial", "Papelera"].map((n) => (
        <div key={n} style={{ padding: "7px 10px", borderRadius: 10, background: n === "Inicio" ? "rgba(255,255,255,.12)" : "transparent", fontWeight: 700 }}>{n}</div>
      ))}
      <Hi id="salir" foco={foco}>
        <div style={{ marginTop: 12, color: "#F2A93B", fontWeight: 700, padding: "8px 10px" }}>Cerrar sesión</div>
      </Hi>
    </div>
    <div style={{ flex: 1, padding: 16 }}>
      <div style={{ fontFamily: "Fredoka, Inter, sans-serif", fontSize: 28, marginBottom: 10 }}>Buen día</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
        {[["4", "pedidos"], ["2", "pendientes"], ["7", "sellos"]].map(([n, l]) => (
          <div key={l} style={{ background: "#fff", borderRadius: 14, padding: 10 }}>
            <b style={{ fontFamily: "Fredoka, Inter, sans-serif", fontSize: 28 }}>{n}</b>
            <div style={{ color: muted }}>{l}</div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const pantallas: Record<Pantalla, React.FC<{ foco?: string }>> = {
  entrar: Entrar,
  inicio: Inicio,
  pedido: Pedido,
  menu: Menu,
  opciones: Opciones,
  horario: Horario,
  sellos: Sellos,
  galeria: Galeria,
  graficas: Graficas,
  historial: Historial,
  papelera: Papelera,
  escritorio: Escritorio,
};

export const Phone: React.FC<{ pantalla: Pantalla; foco?: string }> = ({ pantalla, foco }) => {
  const Vista = pantallas[pantalla];
  return (
    <div style={{ height: "100%", borderRadius: 36, overflow: "hidden", boxShadow: "0 24px 50px -24px rgba(43,27,21,.45)", border: "8px solid #2B1B15" }}>
      <Vista foco={foco} />
    </div>
  );
};
