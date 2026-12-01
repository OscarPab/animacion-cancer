import { concepto, ejercicio, portada, type Leccion } from "../types";

export const cap28: Leccion = {
  cap: 28,
  bloque: "Electrostática",
  titulo: "El campo eléctrico",
  slides: [
    portada("La carga modifica el espacio a su alrededor", "El campo es la fuerza por unidad de carga de prueba. Los ejercicios son originales.", "campo", [
      { text: "Definición de E y líneas de campo" },
      { text: "El dipolo y su torque" },
      { text: "Anillo, disco y línea de carga" },
      { text: "Cómo se mueve una carga dentro de E" },
    ]),
    concepto("Definir el campo sin acción a distancia", "campo", [
      { text: "Se pone una carga de prueba q0, pequeña y positiva, y se mide la fuerza.", tex: "\\mathbf{E}=\\mathbf{F}/q_0" },
      { text: "La unidad es el newton entre coulomb, que equivale al volt entre metro." },
      { text: "De una carga puntual, E = k |q| / r². Sale si q es positiva y entra si es negativa." },
      { text: "q0 tiene que ser tan pequeña que no mueva a las cargas que producen el campo." },
    ]),
    concepto("Las líneas son un mapa, no una trayectoria", "lineas", [
      { text: "La tangente a una línea da la dirección de E. No hace falta una flecha en cada punto." },
      { text: "Donde las líneas están más juntas, el campo es más intenso." },
      { text: "Nacen en las cargas positivas, mueren en las negativas y no se cruzan." },
      { text: "Si se cruzaran, E tendría dos direcciones en un mismo punto." },
    ]),
    concepto("El dipolo eléctrico", "dipolo", [
      { text: "Son dos cargas iguales y opuestas separadas una distancia d.", tex: "\\mathbf{p}=q\\mathbf{d}" },
      { text: "p apunta de la negativa a la positiva, al revés de lo que uno esperaría." },
      { text: "Lejos, sobre el eje, E cae como 1/z³: más rápido que una carga sola.", tex: "E_z=\\dfrac{1}{2\\pi\\epsilon_0}\\dfrac{p}{z^3}" },
      { text: "En un campo uniforme no hay fuerza neta, pero sí un torque τ = p E sen θ." },
    ]),
    concepto("Cuando la carga no es un punto", "anillo", [
      { text: "Se parte el objeto en dq y se integra dE. La simetría cancela componentes.", tex: "d\\mathbf{E}=\\dfrac{1}{4\\pi\\epsilon_0}\\dfrac{dq}{r^2}\\hat{\\mathbf{r}}" },
      { text: "Anillo, sobre su eje: Ez = k Q z / (z² + R²)^(3/2)." },
      { text: "Disco, sobre su eje: Ez = (σ / 2ε0) [1 − z / √(z² + R²)]." },
      { text: "Línea infinita: E = λ / (2 π ε0 r). Lámina infinita: E = σ / (2 ε0)." },
    ]),
    concepto("Qué le pasa a una carga metida en un campo", "placas", [
      { text: "Una carga puntual siente F = q E, y por eso a = q E / m." },
      { text: "Esa es la base del tubo de rayos y del experimento de Millikan." },
      { text: "Un dipolo en campo uniforme solo gira. Su energía es U = −p · E.", tex: "U=-pE\\cos\\theta" },
      { text: "El torque lo lleva hacia θ = 0, donde la energía potencial es mínima." },
    ]),
    ejercicio(1, "Campo de dos cargas", "q1 = +5.0 nC está en el origen y q2 = −3.0 nC en x = 0.40 m. Halla E en x = 0.10 m.", "campo", [
      { text: "El punto está a 0.10 m de q1 y a 0.30 m de q2. Sumamos vectores." },
      { text: "E1 = k (5.0×10⁻⁹) / (0.10)² = 4.50×10³ N/C, hacia +x." },
      { text: "E2 = k (3.0×10⁻⁹) / (0.30)² = 3.00×10² N/C." },
      { text: "q2 es negativa y el punto está a su izquierda, así que E2 también apunta hacia +x." },
      { text: "E = 4.79×10³ N/C en la dirección +x. Las dos contribuciones se refuerzan.", tex: "E=4.79\\times10^{3}\\ \\mathrm{N/C}" },
    ]),
    ejercicio(2, "Campo en el eje de un anillo", "Un anillo de radio 5.0 cm carga +8.0 μC. Calcula E en el eje, a z = R.", "anillo", [
      { text: "En el eje solo sobrevive la componente z. Las radiales se cancelan por parejas.", tex: "E_z=\\dfrac{kQz}{(z^2+R^2)^{3/2}}" },
      { text: "z = R = 0.050 m y z² + R² = 0.0050 m²." },
      { text: "(z² + R²)^(3/2) = 3.54×10⁻⁴ m³." },
      { text: "k Q z = 3.60×10³. Entonces Ez = 1.02×10⁷ N/C.", tex: "E_z=1.02\\times10^{7}\\ \\mathrm{N/C}" },
      { text: "Apunta en +z, alejándose del anillo, porque Q es positiva." },
    ]),
    ejercicio(3, "Línea infinita", "Una línea infinita tiene λ = 4.0 nC/m. ¿Cuánto vale E a 20 cm?", "linea", [
      { text: "Para una línea infinita no se usa k q / r². La distancia entra solo a la primera potencia.", tex: "E=\\dfrac{\\lambda}{2\\pi\\epsilon_0 r}=\\dfrac{2k\\lambda}{r}" },
      { text: "2k = 1.80×10¹⁰. λ = 4.0×10⁻⁹ C/m y r = 0.20 m." },
      { text: "E = (1.80×10¹⁰)(4.0×10⁻⁹) / 0.20 = 3.60×10² N/C." },
      { text: "Si λ es positiva, E es radial y sale de la línea." },
      { text: "Si te alejas al doble, el campo no cae a la cuarta parte: cae a la mitad." },
    ]),
    ejercicio(4, "Electrón entre dos placas", "E = 2.00×10⁴ N/C, de la placa positiva a la negativa. Un electrón sale del reposo en la placa negativa. La separación es 1.20 cm.", "placas", [
      { text: "La fuerza sobre el electrón es opuesta a E, así que acelera hacia la placa positiva." },
      { text: "a = e E / m. Con m = 9.109×10⁻³¹ kg, a = 3.52×10¹⁵ m/s².", tex: "a=eE/m" },
      { text: "Sale del reposo, entonces d = ½ a t² y t = √(2d / a)." },
      { text: "d = 0.0120 m. t = 2.61×10⁻⁹ s.", tex: "t=2.61\\times10^{-9}\\ \\mathrm{s}" },
      { text: "En unos nanosegundos cruza. La aceleración es enorme porque la masa es diminuta." },
    ]),
    ejercicio(5, "Torque y energía de un dipolo", "p = 6.2×10⁻³⁰ C·m forma 60° con un campo de 4.0×10⁵ N/C. Halla τ y U.", "torsion", [
      { text: "En campo uniforme la fuerza neta es cero. Lo que hay es un par de giro.", tex: "\\tau=pE\\sin\\theta" },
      { text: "τ = (6.2×10⁻³⁰)(4.0×10⁵) sen 60° = 2.15×10⁻²⁴ N·m." },
      { text: "La energía usa el coseno, no el seno.", tex: "U=-pE\\cos\\theta" },
      { text: "U = −(6.2×10⁻³⁰)(4.0×10⁵)(0.50) = −1.24×10⁻²⁴ J." },
      { text: "El torque disminuye θ. La energía más baja está cuando p queda alineado con E." },
    ]),
  ],
};
