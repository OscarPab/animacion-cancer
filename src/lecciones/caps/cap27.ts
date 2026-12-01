import { concepto, ejercicio, portada, type Leccion } from "../types";

export const cap27: Leccion = {
  cap: 27,
  bloque: "Electrostática",
  titulo: "La carga eléctrica y la ley de Coulomb",
  slides: [
    portada("Dos signos, una fuerza y paquetes de e", "Ejercicios originales, resueltos con la misma herramienta del capítulo. No son enunciados del libro.", "signos", [
      { text: "Qué es la carga y cómo se transfiere" },
      { text: "Conductores, aislantes y semiconductores" },
      { text: "Coulomb y la suma vectorial" },
      { text: "Cuantización y conservación" },
    ]),
    concepto("Dos signos, y la materia casi siempre neutra", "signos", [
      { text: "Hay carga positiva y negativa. Igual signo repele; signo opuesto atrae." },
      { text: "Un cuerpo neutro tiene el mismo número de protones y de electrones." },
      { text: "Al frotar o al hacer contacto se mueven electrones. Los protones se quedan en el núcleo." },
      { text: "Quien pierde electrones queda positivo. Quien los gana, negativo." },
    ]),
    concepto("Dónde puede moverse la carga", "materiales", [
      { text: "En un metal, los electrones de valencia recorren todo el material." },
      { text: "En el vidrio o el plástico, la carga se queda en el lugar donde se depositó." },
      { text: "El silicio y el germanio están en medio. Impurezas, temperatura o luz cambian cuánto conducen." },
      { text: "Por eso el cobre lleva la corriente y el forro de plástico la contiene." },
    ]),
    concepto("La ley de Coulomb", "coulomb", [
      { text: "La fuerza crece con el producto de las cargas y cae con el cuadrado de la distancia.", tex: "F=\\dfrac{1}{4\\pi\\epsilon_0}\\dfrac{|q_1 q_2|}{r^2}" },
      { text: "La constante k vale 8.99×10⁹ N·m²/C². ε0 vale 8.854×10⁻¹² C²/(N·m²)." },
      { text: "El vector apunta sobre la recta que une las cargas: repulsión si q1 q2 > 0." },
      { text: "La magnitud usa el valor absoluto. El signo solo dice el sentido." },
    ]),
    concepto("Varias cargas: se suman vectores", "superposicion", [
      { text: "La fuerza neta sobre una carga es la suma de las fuerzas de cada una de las demás.", tex: "\\mathbf{F}_1=\\mathbf{F}_{12}+\\mathbf{F}_{13}+\\cdots" },
      { text: "No se suman las magnitudes si las fuerzas no van en la misma recta." },
      { text: "Conviene descomponer en x e y, sumar cada eje y al final sacar el módulo." },
      { text: "La simetría suele cancelar un eje entero. Hay que buscarla antes de calcular." },
    ]),
    concepto("La carga viene en paquetes y se conserva", "cuantos", [
      { text: "Cualquier carga observable es un número entero de cargas elementales.", tex: "q=ne,\\quad e=1.602\\times10^{-19}\\ \\mathrm{C}" },
      { text: "n puede ser negativo: eso es exceso de electrones." },
      { text: "En un sistema aislado la carga neta no cambia, ni en una reacción nuclear." },
      { text: "Tampoco cambia si una partícula se aniquila con su antipartícula." },
    ]),
    ejercicio(1, "Fuerza entre dos cargas", "Dos cargas puntuales, +2.0 μC y −3.0 μC, están separadas 12 cm. Halla la fuerza y su sentido.", "parAtrae", [
      { text: "Pasamos todo al SI: q1 = +2.0×10⁻⁶ C, q2 = −3.0×10⁻⁶ C, r = 0.12 m." },
      { text: "La magnitud no lleva el signo de las cargas.", tex: "F=k\\dfrac{|q_1 q_2|}{r^2}" },
      { text: "|q1 q2| = 6.0×10⁻¹² C² y r² = 0.0144 m²." },
      { text: "F = (8.99×10⁹)(6.0×10⁻¹²) / 0.0144 = 3.75 N." },
      { text: "Los signos son opuestos, así que es de atracción: cada una es jalada hacia la otra." },
    ]),
    ejercicio(2, "Tres cargas en triángulo", "Triángulo equilátero de 20 cm. En A y en B hay +4.0 μC; en C, +2.0 μC. Fuerza neta sobre C.", "superposicion", [
      { text: "A y B empujan a C con fuerzas del mismo tamaño, abiertas 60°." },
      { text: "Cada una vale k (4.0×10⁻⁶)(2.0×10⁻⁶) / (0.20)² = 1.80 N." },
      { text: "Las componentes horizontales se cancelan. Las verticales se suman." },
      { text: "El ángulo con la altura es 30°, así que F = 2 (1.80) cos 30°.", tex: "F=1.80\\sqrt{3}=3.11\\ \\mathrm{N}" },
      { text: "Sentido: se aleja de la base, porque las tres cargas son positivas." },
    ]),
    ejercicio(3, "Eléctrica contra gravedad", "Compara la fuerza eléctrica y la gravitatoria entre un protón y un electrón separados 5.29×10⁻¹¹ m.", "atomo", [
      { text: "Las dos fuerzas usan la misma distancia. G = 6.674×10⁻¹¹ y k = 8.99×10⁹." },
      { text: "La eléctrica es de Coulomb con las dos cargas elementales.", tex: "F_e=k e^2/r^2=8.24\\times10^{-8}\\ \\mathrm{N}" },
      { text: "La gravitatoria usa las masas del protón y del electrón.", tex: "F_g=G m_p m_e/r^2=3.63\\times10^{-47}\\ \\mathrm{N}" },
      { text: "El cociente Fe / Fg sale 2.27×10³⁹." },
      { text: "Dentro del átomo, la gravedad no decide nada. Manda la fuerza eléctrica." },
    ]),
    ejercicio(4, "Cuántos electrones son −1.00 nC", "Una mota tiene carga −1.00 nC. ¿Cuántos electrones de exceso lleva?", "cuantos", [
      { text: "La carga es un número entero de e. Despejamos n = q / e." },
      { text: "q = −1.00×10⁻⁹ C y e = 1.602×10⁻¹⁹ C." },
      { text: "n = −1.00×10⁻⁹ / 1.602×10⁻¹⁹ = −6.24×10⁹.", tex: "n=-6.24\\times10^{9}" },
      { text: "El signo menos no es un conteo negativo: indica exceso de electrones." },
      { text: "Hay 6.24 mil millones de electrones de más. No hay fracciones de e." },
    ]),
    ejercicio(5, "Dos esferas que se tocan", "Esferas idénticas, +6.0 μC y −2.0 μC, a 30 cm. Se tocan y se separan otra vez 30 cm. Compara la fuerza.", "contacto", [
      { text: "Antes: F = k (6.0×10⁻⁶)(2.0×10⁻⁶) / (0.30)² = 1.20 N, de atracción." },
      { text: "Al tocarse, la carga total se conserva y, como son iguales, se reparte a la mitad." },
      { text: "Carga total = +4.0 μC. Cada esfera queda con +2.0 μC." },
      { text: "Después: F' = k (2.0×10⁻⁶)² / (0.30)² = 0.400 N.", tex: "F'=0.400\\ \\mathrm{N}" },
      { text: "Cambió el sentido: ahora se repelen, y la fuerza es tres veces más pequeña." },
    ]),
  ],
};
