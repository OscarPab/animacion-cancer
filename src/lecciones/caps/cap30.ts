import { concepto, ejercicio, portada, type Leccion } from "../types";

export const cap30: Leccion = {
  cap: 30,
  bloque: "Electrostática",
  titulo: "El potencial eléctrico",
  slides: [
    portada("La misma física, ahora con un escalar", "La fuerza electrostática es conservativa. Conviene integrar el campo una vez y trabajar con V. Ejercicios originales.", "potencial", [
      { text: "Energía potencial y potencial" },
      { text: "Cargas puntuales, continuo y dipolo" },
      { text: "Equipotenciales y E = −∇V" },
      { text: "Conductores, puntas y Van de Graaff" },
    ]),
    concepto("De la fuerza al volt", "potencial", [
      { text: "El trabajo de la fuerza electrostática no depende del camino.", tex: "\\Delta U=U_b-U_a=-W_{ab}" },
      { text: "El potencial es esa energía por unidad de carga. Se mide en volts: 1 V = 1 J/C.", tex: "V_b-V_a=-\\int_a^b\\mathbf{E}\\cdot d\\mathbf{s}" },
      { text: "Un electrón que cruza 1 V gana 1 eV = 1.602×10⁻¹⁹ J." },
      { text: "V es escalar. Se suman números con signo, no vectores." },
    ]),
    concepto("Potencial de cargas y de un dipolo", "potencial", [
      { text: "Con V = 0 en el infinito, una carga puntual da V = k q / r.", tex: "V=\\dfrac{1}{4\\pi\\epsilon_0}\\dfrac{q}{r}" },
      { text: "Varias cargas: suma algebraica de k qi / ri. Una negativa resta." },
      { text: "Un cuerpo continuo se integra: V = k ∫ dq / r." },
      { text: "Un dipolo lejano vale V = k p cos θ / r². Cae más rápido que una carga." },
    ]),
    concepto("Equipotenciales y cómo recuperar E", "equipot", [
      { text: "En una equipotencial, todos los puntos tienen el mismo V. Moverse sobre ella no cuesta trabajo." },
      { text: "E la cruza en perpendicular y apunta hacia donde V baja más rápido." },
      { text: "Si se conoce V(x, y, z), el campo es el gradiente cambiado de signo.", tex: "\\mathbf{E}=-\\nabla V" },
      { text: "Una sola derivada parcial no basta si V cambia en más de un eje." },
    ]),
    concepto("Conductores, puntas y el efecto corona", "esferas", [
      { text: "En equilibrio, todo el conductor —por dentro y en la superficie— está al mismo potencial." },
      { text: "Dos esferas unidas por un alambre igualan V, así que q1 / R1 = q2 / R2." },
      { text: "La esfera chica queda con más densidad: σ1 / σ2 = R2 / R1." },
      { text: "Por eso una punta produce un campo enorme y puede ionizar el aire: efecto corona." },
    ]),
    concepto("Para qué sirve un potencial de millones de volts", "esferas", [
      { text: "El generador de Van de Graaff carga un cascarón grande hasta millones de volts." },
      { text: "Una carga que cae por esa diferencia gana energía K = q ΔV." },
      { text: "Eso acelera partículas sin necesidad de dibujar el campo en cada punto." },
      { text: "El potencial no dice la trayectoria. Para la trayectoria sigue haciendo falta la fuerza." },
    ]),
    ejercicio(1, "Potencial y trabajo", "q1 = +3.0 μC está en el origen y q2 = −1.0 μC en x = 0.50 m. Halla V en x = 0.20 m y el trabajo para traer ahí +2.0 μC desde el infinito.", "potencial", [
      { text: "V es suma escalar. El punto está a 0.20 m de q1 y a 0.30 m de q2." },
      { text: "V1 = k (3.0×10⁻⁶) / 0.20 = 1.35×10⁵ V." },
      { text: "V2 = k (−1.0×10⁻⁶) / 0.30 = −3.00×10⁴ V. V = 1.05×10⁵ V.", tex: "V=1.05\\times10^{5}\\ \\mathrm{V}" },
      { text: "Desde el infinito, con V(∞) = 0, el trabajo externo a velocidad constante es q3 V." },
      { text: "W = (2.0×10⁻⁶)(1.05×10⁵) = 0.210 J.", tex: "W=0.210\\ \\mathrm{J}" },
    ]),
    ejercicio(2, "Potencial de un dipolo sobre su eje", "Un dipolo p = 4.0×10⁻³⁰ C·m. Halla V sobre el eje, a 2.0 nm, del lado de la carga positiva.", "dipolo", [
      { text: "Lejos, y sobre el eje, cos θ = 1.", tex: "V=\\dfrac{1}{4\\pi\\epsilon_0}\\dfrac{p}{r^2}" },
      { text: "r = 2.0×10⁻⁹ m y r² = 4.0×10⁻¹⁸ m²." },
      { text: "k p = 3.60×10⁻²⁰. V = 8.99×10⁻³ V." },
      { text: "Del lado negativo, cos θ = −1 y el potencial cambia de signo." },
      { text: "Cae como 1/r², no como 1/r. A esta distancia ya se puede usar la fórmula lejana." },
    ]),
    ejercicio(3, "Sacar el campo de un potencial", "En una región, V(x) = (12 V/m²) x². Halla E en x = 0.25 m.", "gradiente", [
      { text: "Solo depende de x, así que Ey y Ez son cero.", tex: "E_x=-\\dfrac{dV}{dx}" },
      { text: "dV/dx = 24 x, en V/m." },
      { text: "En x = 0.25 m, dV/dx = 6.0 V/m y Ex = −6.0 V/m." },
      { text: "E apunta hacia −x, que es hacia donde V disminuye.", tex: "\\mathbf{E}=6.0\\ \\mathrm{N/C}\\ \\mathrm{en\\ -x}" },
      { text: "N/C y V/m son la misma unidad. El número 6.0 no cambia al pasar de una a otra." },
    ]),
    ejercicio(4, "Dos esferas conectadas", "Radios 2.0 cm y 6.0 cm, con 8.0 nC y 4.0 nC. Se unen con un alambre largo. Halla las cargas finales y el potencial común.", "esferas", [
      { text: "La carga total se conserva: 12.0 nC. Al conectarlas, V1 = V2." },
      { text: "V igual implica q / R igual, así que q1 / q2 = R1 / R2 = 1/3." },
      { text: "q1 + 3 q1 = 12 nC. q1 = 3.0 nC y q2 = 9.0 nC." },
      { text: "V = k q1 / R1 = 1.35×10³ V.", tex: "V=1.35\\times10^{3}\\ \\mathrm{V}" },
      { text: "σ1 / σ2 = R2 / R1 = 3. La esfera chica tiene menos carga, pero más campo junto a su superficie." },
    ]),
    ejercicio(5, "Electrón acelerado por 250 V", "Un electrón sale del reposo y cruza una diferencia de 250 V. Halla su energía cinética y su rapidez.", "placas", [
      { text: "La energía que gana es q ΔV. Para un electrón, son 250 eV." },
      { text: "En joules: K = 250 × 1.602×10⁻¹⁹ = 4.01×10⁻¹⁷ J.", tex: "K=e\\Delta V" },
      { text: "K = ½ m v², con m = 9.109×10⁻³¹ kg." },
      { text: "v = √(2K / m) = 9.38×10⁶ m/s.", tex: "v=9.38\\times10^{6}\\ \\mathrm{m/s}" },
      { text: "Es rápida, pero todavía muy por debajo de la luz. No hace falta relatividad." },
    ]),
  ],
};
