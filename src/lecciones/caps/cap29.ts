import { concepto, ejercicio, portada, type Leccion } from "../types";

export const cap29: Leccion = {
  cap: 29,
  bloque: "Electrostática",
  titulo: "La ley de Gauss",
  slides: [
    portada("El flujo cuenta la carga encerrada", "Gauss equivale a Coulomb, y es rápida cuando hay simetría. Ejercicios originales.", "gauss", [
      { text: "Flujo eléctrico" },
      { text: "La ley y las cargas de afuera" },
      { text: "Conductores en equilibrio" },
      { text: "Esfera, línea, lámina y cilindro" },
    ]),
    concepto("Flujo: cuánto campo atraviesa una superficie", "flujo", [
      { text: "En una superficie cerrada, dA apunta siempre hacia afuera.", tex: "\\Phi_E=\\oint\\mathbf{E}\\cdot d\\mathbf{A}" },
      { text: "Si E es paralelo a la superficie, ese trozo no aporta flujo." },
      { text: "Si E sale, el flujo es positivo. Si entra, es negativo." },
      { text: "El flujo no es el campo. Una superficie grande puede tener poco flujo." },
    ]),
    concepto("Lo que dice la ley de Gauss", "gauss", [
      { text: "El flujo neto por cualquier superficie cerrada vale la carga interior entre ε0.", tex: "\\epsilon_0\\oint\\mathbf{E}\\cdot d\\mathbf{A}=q_\\mathrm{enc}" },
      { text: "Las cargas de afuera sí cambian E en cada punto, pero su flujo neto es cero." },
      { text: "Toda línea que entra por una carga externa vuelve a salir." },
      { text: "Sirve para calcular E solo si la simetría deja a E constante en la superficie." },
    ]),
    concepto("Un conductor en equilibrio", "conductor", [
      { text: "Dentro del material de un conductor en equilibrio, E es cero." },
      { text: "Si no lo fuera, las cargas libres seguirían moviéndose." },
      { text: "Por Gauss, el exceso de carga se va a la superficie exterior." },
      { text: "Justo afuera, E es perpendicular y vale σ / ε0. Una cavidad vacía queda blindada." },
    ]),
    concepto("Elegir la superficie según la simetría", "cilindro", [
      { text: "Esfera: una esfera gaussiana. Cilindro largo: un cilindro coaxial. Plano: una pastilla." },
      { text: "Fuera de cualquier distribución esférica, E = k q / r², como si todo estuviera en el centro." },
      { text: "Dentro de una esfera aislante uniforme, E = k q r / R³. Crece con r.", tex: "E_\\mathrm{dentro}=\\dfrac{1}{4\\pi\\epsilon_0}\\dfrac{qr}{R^3}" },
      { text: "En la superficie los dos resultados coinciden. Si no coinciden, hay un error." },
    ]),
    concepto("Lo que la ley no hace sola", "flujo", [
      { text: "Sin simetría, Gauss sigue siendo cierta, pero no despeja E." },
      { text: "El flujo da un número global. El campo es local y puede variar sobre la superficie." },
      { text: "Por eso un cubo con una carga en el centro sirve para el flujo, no para E en una esquina." },
      { text: "Primero se dibuja la simetría. Después se elige la superficie. Al final se despeja." },
    ]),
    ejercicio(1, "Flujo por una cara de un cubo", "Una carga de 4.0 nC está en el centro de un cubo. ¿Cuánto flujo sale por una sola cara?", "flujo", [
      { text: "Gauss da el flujo total, sin importar el tamaño del cubo.", tex: "\\Phi=q/\\epsilon_0" },
      { text: "Φ = 4.0×10⁻⁹ / 8.854×10⁻¹² = 452 N·m²/C." },
      { text: "La carga está en el centro, así que las seis caras son equivalentes." },
      { text: "Por una cara sale la sexta parte: 75.3 N·m²/C.", tex: "\\Phi_\\mathrm{cara}=75.3\\ \\mathrm{N\\cdot m^2/C}" },
      { text: "Si la carga no estuviera en el centro, el total seguiría igual, pero cada cara cambiaría." },
    ]),
    ejercicio(2, "Esfera aislante uniforme", "Una esfera aislante de radio 6.0 cm tiene 12 nC repartidos uniforme. Halla E a 3.0 cm y a 10 cm.", "gauss", [
      { text: "Afuera, r = 0.10 m > R. Se comporta como carga puntual.", tex: "E=kq/r^2=1.08\\times10^{4}\\ \\mathrm{N/C}" },
      { text: "Adentro, la gaussiana de radio r solo encierra la carga q (r³ / R³)." },
      { text: "E = k q r / R³ = 1.50×10⁴ N/C en r = 3.0 cm.", tex: "E=kq r/R^3" },
      { text: "En la superficie, E = k q / R² = 3.00×10⁴ N/C. A mitad de radio es la mitad: coincide." },
      { text: "Dentro crece con r. Fuera cae con r². El máximo está en la superficie." },
    ]),
    ejercicio(3, "Esfera conductora aislada", "Un conductor esférico de radio 8.0 cm tiene 15 nC. Halla E a 4.0 cm y a 12 cm, y la densidad superficial.", "conductor", [
      { text: "A 4.0 cm estamos dentro del material. En equilibrio, E = 0." },
      { text: "Toda la carga está en la superficie. A 12 cm vale la ley de la carga puntual.", tex: "E=kq/r^2=9.36\\times10^{3}\\ \\mathrm{N/C}" },
      { text: "σ = Q / (4 π R²) = 1.87×10⁻⁷ C/m²." },
      { text: "Justo afuera, E = σ / ε0, perpendicular a la superficie." },
      { text: "Una cavidad vacía dentro de este conductor también tendría E = 0." },
    ]),
    ejercicio(4, "Lámina infinita no conductora", "Una lámina infinita no conductora tiene σ = 5.0 nC/m². Halla E a cada lado.", "lamina", [
      { text: "La pastilla gaussiana cruza la lámina. El flujo sale por las dos tapas.", tex: "E=\\sigma/(2\\epsilon_0)" },
      { text: "No es σ / ε0. Esa fórmula es la del conductor, donde el campo interior es cero." },
      { text: "E = 5.0×10⁻⁹ / (2 × 8.854×10⁻¹²) = 282 N/C." },
      { text: "A un lado apunta hacia arriba y al otro hacia abajo, si σ es positiva." },
      { text: "No depende de la distancia: mientras la lámina se vea infinita, E es el mismo." },
    ]),
    ejercicio(5, "Cilindro largo con densidad uniforme", "Un cilindro aislante de radio 2.0 cm tiene λ = 6.0 nC/m. Halla E a 1.0 cm y a 5.0 cm.", "cilindro", [
      { text: "Afuera se usa toda la λ, como si fuera una línea.", tex: "E=\\lambda/(2\\pi\\epsilon_0 r)=2.16\\times10^{3}\\ \\mathrm{N/C}" },
      { text: "Adentro, la carga encerrada en una longitud L es λ L (r² / R²)." },
      { text: "E = λ r / (2 π ε0 R²) = 2.70×10³ N/C a 1.0 cm.", tex: "E=\\dfrac{\\lambda r}{2\\pi\\epsilon_0 R^2}" },
      { text: "En la superficie, E = 5.39×10³ N/C. A mitad de radio es la mitad, y cuadra." },
      { text: "Otra vez: dentro crece con r, fuera cae como 1/r." },
    ]),
  ],
};
