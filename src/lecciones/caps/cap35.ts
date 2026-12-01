import { concepto, ejercicio, portada, type Leccion } from "../types";

export const cap35: Leccion = {
  cap: 35,
  bloque: "Magnetostática",
  titulo: "La ley de Ampère",
  slides: [
    portada("Las corrientes fabrican el campo", "Biot-Savart siempre sirve. Ampère es el atajo cuando hay simetría. Ejercicios originales.", "biot", [
      { text: "Biot-Savart: alambre, arco y eje" },
      { text: "Fuerza entre dos cables" },
      { text: "La ley de Ampère" },
      { text: "Solenoide y toroide" },
    ]),
    concepto("La contribución de un pedacito de corriente", "biot", [
      { text: "Un elemento i ds produce un dB perpendicular a ds y a la línea que va al punto.", tex: "d\\mathbf{B}=\\dfrac{\\mu_0}{4\\pi}\\dfrac{i\\,d\\mathbf{s}\\times\\hat{\\mathbf{r}}}{r^2}" },
      { text: "μ0 = 4π×10⁻⁷ T·m/A. Por eso μ0 / (2π) = 2×10⁻⁷." },
      { text: "Alambre largo: B = μ0 i / (2 π R), en círculos. Mano derecha: pulgar con i, dedos con B." },
      { text: "Arco de ángulo φ: en el centro, B = μ0 i φ / (4 π R). Espira completa: μ0 i / (2 R)." },
    ]),
    concepto("Dos cables paralelos", "cables", [
      { text: "Cada cable vive en el campo del otro. La fuerza por metro es μ0 i1 i2 / (2 π d).", tex: "F/L=\\dfrac{\\mu_0 i_1 i_2}{2\\pi d}" },
      { text: "Mismo sentido: se atraen. Sentidos opuestos: se repelen." },
      { text: "Es al revés que dos cargas del mismo signo. Aquí lo que se compara es el sentido de i." },
      { text: "Esta fuerza es la que define, históricamente, la unidad de corriente." },
    ]),
    concepto("Ampère, cuando la simetría alcanza", "ampere", [
      { text: "La circulación de B en un camino cerrado vale μ0 por la corriente que ese camino abraza.", tex: "\\oint\\mathbf{B}\\cdot d\\mathbf{s}=\\mu_0 i_\\mathrm{enc}" },
      { text: "Sirve si B es constante y paralela al camino, o perpendicular y no aporta." },
      { text: "Dentro de un cilindro largo con corriente uniforme, B = μ0 i r / (2 π R²)." },
      { text: "Fuera, da lo mismo que un alambre delgado: toda la i cuenta y B cae como 1/r." },
    ]),
    concepto("Solenoide y toroide", "solenoide", [
      { text: "En un solenoide ideal, largo y apretado, afuera B es cero." },
      { text: "Adentro es uniforme y vale μ0 n i, con n = N / L vueltas por metro.", tex: "B=\\mu_0 n i" },
      { text: "En un toroide el campo se queda dentro del anillo y da vueltas con él." },
      { text: "B = μ0 N i / (2 π r). Depende de a qué radio mires, no es tan uniforme como el solenoide." },
    ]),
    concepto("Qué camino elegir", "toroide", [
      { text: "Círculos alrededor de un cable recto. Rectángulo que entra al solenoide. Círculo dentro del toroide." },
      { text: "Si el camino no abraza corriente, la circulación es cero. Eso no siempre significa B = 0." },
      { text: "Afuera del solenoide ideal, la simetría y Ampère juntos sí obligan a B = 0." },
      { text: "Sin simetría, toca volver a Biot-Savart e integrar." },
    ]),
    ejercicio(1, "Campo de un cable largo", "Un cable recto lleva 15 A. Halla B a 4.0 cm y di cómo son las líneas.", "biot", [
      { text: "La fórmula del alambre infinito ya es la integral de Biot-Savart.", tex: "B=\\dfrac{\\mu_0 i}{2\\pi R}" },
      { text: "Con μ0 / (2π) = 2.00×10⁻⁷, B = (2.00×10⁻⁷)(15) / 0.040." },
      { text: "B = 7.50×10⁻⁵ T.", tex: "B=7.50\\times10^{-5}\\ \\mathrm{T}" },
      { text: "Las líneas son círculos centrados en el cable. No empiezan ni terminan." },
      { text: "Si el pulgar va con la corriente, los dedos dan el sentido de B." },
    ]),
    ejercicio(2, "Centro de una bobina plana", "50 vueltas, radio 8.0 cm, corriente 3.0 A. Halla B en el centro.", "espiraCentro", [
      { text: "Una vuelta en su centro produce μ0 i / (2 R). N vueltas, si están juntas, multiplican por N.", tex: "B=N\\dfrac{\\mu_0 i}{2R}" },
      { text: "R = 0.080 m. μ0 i / (2 R) = 2.36×10⁻⁵ T por vuelta." },
      { text: "B = 1.18×10⁻³ T.", tex: "B=1.18\\times10^{-3}\\ \\mathrm{T}" },
      { text: "Sobre el eje, más lejos, habría que usar B(z) = μ0 i R² / [2 (R² + z²)^(3/2)] y luego multiplicar por N." },
      { text: "En el centro el campo es perpendicular al plano de la bobina." },
    ]),
    ejercicio(3, "¿Se atraen o se empujan?", "Dos cables paralelos, 20 A y 30 A, en el mismo sentido, separados 6.0 cm. Halla la fuerza por metro.", "cables", [
      { text: "Cada uno siente el B del otro, y ese B es perpendicular al cable.", tex: "F/L=\\dfrac{\\mu_0 i_1 i_2}{2\\pi d}" },
      { text: "F/L = (2.00×10⁻⁷)(20)(30) / 0.060 = 2.00×10⁻³ N/m.", tex: "F/L=2.00\\times10^{-3}\\ \\mathrm{N/m}" },
      { text: "Mismo sentido: la fuerza es de atracción." },
      { text: "Si uno se invierte, la magnitud queda igual y el sentido pasa a ser de repulsión." },
      { text: "En un metro de cable la fuerza es 0.002 N. Pequeña, pero es la definición práctica del ampere." },
    ]),
    ejercicio(4, "Dentro y fuera de un cable grueso", "Radio 2.0 mm, corriente 8.0 A uniforme. Halla B a 1.0 mm y a 4.0 mm.", "ampere", [
      { text: "A 4.0 mm estamos afuera. Cuenta toda la corriente.", tex: "B=\\dfrac{\\mu_0 i}{2\\pi r}=4.00\\times10^{-4}\\ \\mathrm{T}" },
      { text: "A 1.0 mm, la curva amperiana solo abraza la fracción del área, (r / R)²." },
      { text: "B = μ0 i r / (2 π R²) = 4.00×10⁻⁴ T.", tex: "B_\\mathrm{dentro}=\\dfrac{\\mu_0 i r}{2\\pi R^2}" },
      { text: "En la superficie, r = R, B = 8.00×10⁻⁴ T. A mitad de radio es la mitad, y coincide." },
      { text: "El valor de afuera, al doble del radio, vuelve a ser 4.00×10⁻⁴ T. Misma cifra, distinta razón." },
    ]),
    ejercicio(5, "Solenoide y toroide", "Un solenoide tiene n = 2000 vueltas/m e i = 2.5 A. Un toroide tiene 400 vueltas, la misma corriente, y se mide a r = 8.0 cm.", "solenoide", [
      { text: "Dentro del solenoide ideal, B = μ0 n i.", tex: "B=\\mu_0 n i=6.28\\times10^{-3}\\ \\mathrm{T}" },
      { text: "Afuera de ese solenoide, B = 0." },
      { text: "En el toroide, B = μ0 N i / (2 π r).", tex: "B=2.50\\times10^{-3}\\ \\mathrm{T}" },
      { text: "El toroide no es uniforme: si r crece, B baja." },
      { text: "Los dos concentran el campo donde está el vacío del bobinado, y casi no lo dejan escapar." },
    ]),
  ],
};
