import { concepto, ejercicio, portada, type Leccion } from "../types";

export const cap34: Leccion = {
  cap: 34,
  bloque: "Magnetostática",
  titulo: "El campo magnético",
  slides: [
    portada("La fuerza que no hace trabajo", "B desvía, no empuja a lo largo de la velocidad. Ejercicios originales.", "lorentz", [
      { text: "Fuerza sobre una carga y fuerza de Lorentz" },
      { text: "Círculos, hélices y ciclotrón" },
      { text: "Efecto Hall" },
      { text: "Alambres y el dipolo de una espira" },
    ]),
    concepto("Cómo se define B", "lorentz", [
      { text: "La fuerza es perpendicular a v y a B. Su magnitud lleva el seno del ángulo.", tex: "\\mathbf{F}_B=q\\mathbf{v}\\times\\mathbf{B}" },
      { text: "1 T = 1 N/(A·m) = 10⁴ gauss." },
      { text: "Como F es perpendicular a v, no cambia la rapidez ni la energía cinética." },
      { text: "Si hay E y B a la vez, se suman: F = q E + q v × B." },
    ]),
    concepto("Círculo, hélice y ciclotrón", "ciclotron", [
      { text: "Si v es perpendicular a un B uniforme, F es la fuerza centrípeta.", tex: "r=mv/(|q|B)" },
      { text: "La frecuencia no depende de la rapidez: f = |q| B / (2 π m).", tex: "f=|q|B/(2\\pi m)" },
      { text: "Si además hay una componente de v paralela a B, esa componente sigue recta y sale una hélice." },
      { text: "El ciclotrón aprovecha que la frecuencia no cambia al acelerar la partícula." },
    ]),
    concepto("El efecto Hall", "hall", [
      { text: "Una cinta con corriente, metida en un B perpendicular, aparta los portadores hacia un borde." },
      { text: "Ese apartamiento crea un voltaje transversal VH, hasta que la fuerza eléctrica equilibra a la magnética." },
      { text: "El signo de VH dice si los portadores son positivos o negativos." },
      { text: "La concentración sale de n = i B / (e t VH), con t el espesor a lo largo de B." },
    ]),
    concepto("Corrientes y espiras", "espira", [
      { text: "Un tramo recto siente F = i L × B. Si el alambre es curvo, se integra i ds × B.", tex: "\\mathbf{F}=i\\mathbf{L}\\times\\mathbf{B}" },
      { text: "Una espira plana de N vueltas es un dipolo magnético μ = N i A." },
      { text: "A apunta según la mano derecha: dedos con la corriente, pulgar en μ." },
      { text: "El torque es μ × B y la energía es −μ · B, igual que el dipolo eléctrico." },
    ]),
    concepto("Lo que B no puede hacer", "selector", [
      { text: "No acelera una carga en reposo. Si v = 0, la fuerza magnética es cero." },
      { text: "No cambia la energía cinética. Para ganar rapidez hace falta un campo eléctrico." },
      { text: "En un selector de velocidades, E y B se cancelan solo para v = E / B." },
      { text: "Las demás velocidades se desvían y no pasan." },
    ]),
    ejercicio(1, "Hacia dónde empujan a un protón", "Un protón lleva v = 4.0×10⁶ m/s en +x. B = 0.30 T en +z. Halla F y su dirección.", "lorentz", [
      { text: "v y B son perpendiculares, así que sen φ = 1.", tex: "F=qvB" },
      { text: "F = (1.602×10⁻¹⁹)(4.0×10⁶)(0.30) = 1.92×10⁻¹³ N." },
      { text: "El producto v × B es +x cruzado con +z, que da −y." },
      { text: "La carga es positiva, así que F apunta en −y.", tex: "\\mathbf{F}=1.92\\times10^{-13}\\ \\mathrm{N}\\ \\mathrm{en\\ -y}" },
      { text: "La rapidez no cambia. Solo empieza a doblar hacia −y." },
    ]),
    ejercicio(2, "Radio y frecuencia de ese protón", "El mismo protón y el mismo campo de 0.30 T, con v perpendicular a B. Halla r y f.", "ciclotron", [
      { text: "m del protón = 1.673×10⁻²⁷ kg. La fuerza magnética es la centrípeta.", tex: "r=mv/(|q|B)" },
      { text: "r = 0.139 m." },
      { text: "La frecuencia del ciclo no usa la rapidez.", tex: "f=|q|B/(2\\pi m)=4.57\\times10^{6}\\ \\mathrm{Hz}" },
      { text: "Si el protón fuera más rápido, el círculo sería más grande y el periodo, el mismo." },
      { text: "Un electrón, con la misma v y el mismo B, daría un círculo mucho más chico." },
    ]),
    ejercicio(3, "Selector de velocidades", "E = 2.0×10⁴ N/C y B = 0.050 T, perpendiculares entre sí y a la velocidad. ¿Qué v pasa derecha?", "selector", [
      { text: "Para que no se desvíe, la fuerza eléctrica y la magnética tienen que ser iguales y opuestas." },
      { text: "q E = q v B. La carga se cancela, si no es cero.", tex: "v=E/B" },
      { text: "v = 2.0×10⁴ / 0.050 = 4.0×10⁵ m/s.", tex: "v=4.0\\times10^{5}\\ \\mathrm{m/s}" },
      { text: "Sirve para protones y para electrones. Cambia el sentido de las fuerzas, no el valor de v." },
      { text: "Quien vaya más rápido o más lento pega con la pared del selector." },
    ]),
    ejercicio(4, "Torque sobre una bobina", "20 vueltas, 6.0 cm por 8.0 cm, i = 2.5 A, B = 0.40 T. El momento es perpendicular a B. Halla μ y τ.", "espira", [
      { text: "Área de una vuelta: A = 0.060 × 0.080 = 4.8×10⁻³ m²." },
      { text: "μ = N i A = 20 × 2.5 × 4.8×10⁻³ = 0.240 A·m².", tex: "\\mu=NiA" },
      { text: "θ = 90° entre μ y B, así que sen θ = 1 y el torque es máximo." },
      { text: "τ = μ B = 0.096 N·m.", tex: "\\tau=0.096\\ \\mathrm{N\\cdot m}" },
      { text: "Cuando la bobina se alinee con B, sen θ = 0 y el torque se acaba. Ahí U es mínima." },
    ]),
    ejercicio(5, "Voltaje de Hall en cobre", "Cinta de cobre, espesor t = 0.20 mm a lo largo de B, i = 10 A, B = 1.5 T, n = 8.47×10²⁸ m⁻³. Halla VH.", "hall", [
      { text: "En equilibrio, el campo de Hall cancela la fuerza magnética sobre cada portador.", tex: "V_H=iB/(net)" },
      { text: "t = 2.0×10⁻⁴ m. El producto n e t es grande porque hay muchísimos electrones." },
      { text: "VH = 5.53×10⁻⁶ V.", tex: "V_H=5.53\\ \\mu\\mathrm{V}" },
      { text: "Es pequeño. Por eso el Hall en metales pide una buena medición, y en semiconductores se ve mejor." },
      { text: "El signo, no el tamaño, es el que dice que en el cobre mandan los electrones." },
    ]),
  ],
};
