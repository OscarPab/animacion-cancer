import { concepto, ejercicio, portada, type Leccion } from "../types";

export const cap31: Leccion = {
  cap: 31,
  bloque: "Electrostática",
  titulo: "Capacitores y dieléctricos",
  slides: [
    portada("Guardar carga es guardar campo", "La capacitancia depende de la forma y del material, no de la carga que le pongas. Ejercicios originales.", "capacitor", [
      { text: "C = q / V y las tres geometrías" },
      { text: "Serie y paralelo" },
      { text: "Energía en el campo" },
      { text: "Qué hace un dieléctrico" },
    ]),
    concepto("La capacitancia es de la geometría", "capacitor", [
      { text: "Dos conductores con +q y −q, y una diferencia V entre ellos.", tex: "C=q/V" },
      { text: "C sale en farads. 1 F = 1 C/V, y es una unidad enorme: se usan μF, nF y pF." },
      { text: "Placas: C = ε0 A / d. Cilindro: C = 2 π ε0 L / ln(b/a)." },
      { text: "Esferas concéntricas: C = 4 π ε0 a b / (b − a). C no depende de q." },
    ]),
    concepto("Juntar capacitores", "redC", [
      { text: "En paralelo comparten el mismo V. Las capacitancias se suman.", tex: "C_\\mathrm{eq}=\\sum C_n" },
      { text: "En serie todos guardan la misma |q|. Se suman los inversos.", tex: "1/C_\\mathrm{eq}=\\sum 1/C_n" },
      { text: "La serie siempre da una equivalente más chica que la menor del grupo." },
      { text: "El paralelo aumenta el área efectiva. La serie aumenta la separación efectiva." },
    ]),
    concepto("Dónde queda la energía", "energia", [
      { text: "Cargar el capacitor cuesta trabajo, y ese trabajo queda almacenado.", tex: "U=\\dfrac{q^2}{2C}=\\dfrac{1}{2}CV^2=\\dfrac{1}{2}qV" },
      { text: "No está “en las placas”. Está en el campo, con densidad u = ½ ε0 E².", tex: "u=\\dfrac{1}{2}\\epsilon_0 E^2" },
      { text: "Integrar u en el volumen entre las placas devuelve la U de arriba." },
      { text: "Si el campo se debilita y q no cambia, la energía baja." },
    ]),
    concepto("El dieléctrico", "dielectrico", [
      { text: "Un aislante de constante κ > 1 se polariza. Sus moléculas se alinean contra el campo aplicado." },
      { text: "El campo neto baja en un factor κ y la capacitancia sube: C = κ C0." },
      { text: "En las fórmulas basta cambiar ε0 por κ ε0." },
      { text: "Cada material tiene una rigidez dieléctrica: el E máximo antes de que se perfore y conduzca." },
    ]),
    concepto("Batería conectada o desconectada", "capacitor", [
      { text: "Si sigue conectada, V queda fijo y q sube cuando sube C." },
      { text: "Si la desconectas antes de meter el dieléctrico, q queda fija y V baja." },
      { text: "Con q fija, U baja al dividirse entre κ. Con V fijo, U sube porque entra más carga." },
      { text: "La primera pregunta de un problema es: ¿la batería sigue conectada?" },
    ]),
    ejercicio(1, "Placas paralelas a 100 V", "Área 0.20 m², separación 1.0 mm, aire, conectadas a 100 V. Halla C, q, E y U.", "capacitor", [
      { text: "C = ε0 A / d = (8.854×10⁻¹²)(0.20) / 0.0010 = 1.77 nF.", tex: "C=\\epsilon_0 A/d" },
      { text: "q = C V = 1.77×10⁻⁷ C = 177 nC." },
      { text: "E = V / d = 1.00×10⁵ V/m, de la placa positiva a la negativa." },
      { text: "U = ½ C V² = 8.85×10⁻⁶ J.", tex: "U=8.85\\times10^{-6}\\ \\mathrm{J}" },
      { text: "C no cambió al conectar la batería. Lo que cambió fue q, hasta que V llegó a 100 V." },
    ]),
    ejercicio(2, "Una red de tres capacitores", "C1 = 4.0 μF en paralelo con C2 = 6.0 μF, y ese conjunto en serie con C3 = 12 μF. La batería es de 24 V.", "redC", [
      { text: "El paralelo suma: C12 = 10 μF. Luego va en serie con 12 μF." },
      { text: "1/Ceq = 1/10 + 1/12. Ceq = 5.45 μF.", tex: "C_\\mathrm{eq}=5.45\\ \\mu\\mathrm{F}" },
      { text: "La serie guarda una sola carga: q = Ceq V = 131 μC. Esa es la carga de C3." },
      { text: "V3 = q / C3 = 10.9 V. Al paralelo le quedan 13.1 V." },
      { text: "q1 = 52.4 μC y q2 = 78.5 μC. Sumadas dan los 131 μC que salieron de la batería." },
    ]),
    ejercicio(3, "Energía en un volumen de campo", "En 4.0 cm³ hay un campo uniforme de 3.0×10⁵ N/C. Halla la densidad de energía y la energía guardada.", "energia", [
      { text: "La densidad depende solo del campo, no de cómo se produjo.", tex: "u=\\dfrac12\\epsilon_0 E^2" },
      { text: "u = ½ (8.854×10⁻¹²)(3.0×10⁵)² = 0.398 J/m³." },
      { text: "4.0 cm³ = 4.0×10⁻⁶ m³." },
      { text: "U = u × volumen = 1.59×10⁻⁶ J.", tex: "U=1.59\\times10^{-6}\\ \\mathrm{J}" },
      { text: "Es poco porque el volumen es de centímetros cúbicos, aunque el campo sea grande." },
    ]),
    ejercicio(4, "Dieléctrico con la batería ya desconectada", "C0 = 8.0 μF se carga a 12 V y se desconecta. Se inserta κ = 3.0. Qué pasa con q, V, C y U.", "dielectrico", [
      { text: "Desconectada: la carga no tiene por dónde irse. q = C0 V0 = 96 μC, y se queda." },
      { text: "C = κ C0 = 24 μF." },
      { text: "V = q / C = 4.0 V. Bajó justo en el factor κ.", tex: "V=V_0/\\kappa" },
      { text: "U0 = ½ C0 V0² = 5.76×10⁻⁴ J. U = U0 / κ = 1.92×10⁻⁴ J." },
      { text: "La energía que falta se la llevó quien metió el dieléctrico: el campo jaló la lámina hacia adentro." },
    ]),
    ejercicio(5, "Capacitor coaxial", "Radios 2.0 mm y 4.0 mm, longitud 50 cm. Halla C.", "coaxial", [
      { text: "No es un capacitor de placas. La fórmula sale de integrar E entre a y b.", tex: "C=\\dfrac{2\\pi\\epsilon_0 L}{\\ln(b/a)}" },
      { text: "b/a = 2 y ln 2 = 0.693." },
      { text: "2 π ε0 L = 2.78×10⁻¹¹." },
      { text: "C = 4.01×10⁻¹¹ F = 40.1 pF.", tex: "C=40.1\\ \\mathrm{pF}" },
      { text: "Si el radio exterior se acerca al interior, ln(b/a) baja y C sube, como si d fuera menor." },
    ]),
  ],
};
