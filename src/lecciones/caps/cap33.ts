import { concepto, ejercicio, portada, type Leccion } from "../types";

export const cap33: Leccion = {
  cap: 33,
  bloque: "Corriente y circuitos",
  titulo: "Circuitos de corriente continua",
  slides: [
    portada("Baterías, nodos y la curva exponencial", "Dos leyes de conservación alcanzan para cualquier red de corriente continua. Ejercicios originales.", "kirchhoff", [
      { text: "Fuerza electromotriz y resistencia interna" },
      { text: "Nodos y mallas" },
      { text: "Serie, paralelo y medidores" },
      { text: "Cargar y descargar un capacitor" },
    ]),
    concepto("La batería no es un resistor al revés", "bateria", [
      { text: "La fem es el trabajo por unidad de carga que la fuente hace sobre los portadores.", tex: "\\mathcal{E}=dW/dq" },
      { text: "Una batería real tiene resistencia interna r. Al entregar corriente, se come parte del voltaje." },
      { text: "Entre terminales, V = ε − i r mientras entrega corriente.", tex: "V=\\mathcal{E}-ir" },
      { text: "Si i = 0, el voltímetro lee la fem. En cuanto hay corriente, lee menos." },
    ]),
    concepto("Las dos reglas de Kirchhoff", "kirchhoff", [
      { text: "En un nodo, lo que entra es lo que sale. Es la carga que no se acumula.", tex: "\\sum i_\\mathrm{entran}=\\sum i_\\mathrm{salen}" },
      { text: "En una malla, la suma de los cambios de potencial es cero. Es la energía.", tex: "\\sum\\Delta V=0" },
      { text: "A favor de la corriente supuesta, un resistor baja: −i R." },
      { text: "Cruzar una fuente de negativo a positivo suma +ε. Si el resultado sale negativo, la corriente iba al revés." },
    ]),
    concepto("Serie, paralelo y cómo medir", "redR", [
      { text: "En serie pasa la misma corriente y Req = suma de R." },
      { text: "En paralelo hay el mismo voltaje y se suman los inversos.", tex: "1/R_\\mathrm{eq}=\\sum 1/R_n" },
      { text: "El amperímetro va en serie y su resistencia debe ser muy baja, para no estorbar." },
      { text: "El voltímetro va en paralelo y su resistencia debe ser muy alta, para no robar corriente." },
    ]),
    concepto("La constante de tiempo RC", "rc", [
      { text: "Al cargar, la carga se acerca a Cε y la corriente se apaga.", tex: "q=C\\mathcal{E}(1-e^{-t/RC})" },
      { text: "i(t) = (ε / R) e^(−t/RC). Empieza en ε/R y cae." },
      { text: "τ = RC. En un τ, la carga llega al 63 % y la corriente baja al 37 %." },
      { text: "Al descargar, sin batería, q y la magnitud de i caen como e^(−t/RC)." },
    ]),
    concepto("El signo de la corriente al descargar", "descarga", [
      { text: "Si i positiva fue la de carga, al descargar i sale negativa: el sentido se invirtió." },
      { text: "q sigue siendo positiva. Lo que cambia es para dónde se mueve." },
      { text: "La energía inicial es q0² / (2C). El resistor la disipa toda." },
      { text: "Después de varios τ, q y i ya son prácticamente cero." },
    ]),
    ejercicio(1, "Batería con resistencia interna", "ε = 12.0 V, r = 0.50 Ω y una carga R = 5.5 Ω. Halla i, el voltaje en terminales y las dos potencias.", "bateria", [
      { text: "La corriente ve r y R en serie.", tex: "i=\\mathcal{E}/(R+r)=2.00\\ \\mathrm{A}" },
      { text: "V = ε − i r = 12.0 − 1.00 = 11.0 V." },
      { text: "En la carga, P = i² R = 22.0 W." },
      { text: "Dentro de la batería se pierden i² r = 2.00 W." },
      { text: "La fuente entrega i ε = 24.0 W. 22 se aprovechan y 2 calientan la propia batería." },
    ]),
    ejercicio(2, "Serie con un paralelo", "12 V ideales. R1 = 4.0 Ω en paralelo con R2 = 12 Ω, y eso en serie con R3 = 3.0 Ω.", "redR", [
      { text: "1/Rp = 1/4 + 1/12 = 1/3. Rp = 3.0 Ω." },
      { text: "Req = Rp + R3 = 6.0 Ω. i = 12 / 6.0 = 2.00 A, y toda pasa por R3." },
      { text: "V3 = i R3 = 6.0 V. Al paralelo también le tocan 6.0 V." },
      { text: "i1 = 6.0 / 4.0 = 1.50 A. i2 = 6.0 / 12 = 0.500 A.", tex: "i_1+i_2=2.00\\ \\mathrm{A}" },
      { text: "El nodo cierra: 1.50 + 0.500 = 2.00. Si no cerrara, el paralelo estaría mal." },
    ]),
    ejercicio(3, "Dos mallas", "Malla izquierda: 16 V y 2.0 Ω arriba. Centro: 5.0 Ω. Malla derecha: 6.0 V, con el positivo también arriba, y 4.0 Ω. Las dos corrientes se suponen horarias.", "kirchhoff", [
      { text: "En el centro, la horaria izquierda baja y la derecha sube. Hacia abajo queda I1 − I2." },
      { text: "Malla izquierda: 16 − 2 I1 − 5(I1 − I2) = 0, o sea 7 I1 − 5 I2 = 16." },
      { text: "Malla derecha: la de 6 V se recorre de + a −, así que resta. −6 − 4 I2 − 5(I2 − I1) = 0." },
      { text: "Eso es 5 I1 − 9 I2 = 6. Al sustituir, I1 = 3.00 A e I2 = 1.00 A.", tex: "I_1=3.00\\ \\mathrm{A},\\ I_2=1.00\\ \\mathrm{A}" },
      { text: "En el centro bajan 2.00 A. Los signos positivos confirman los sentidos que se supusieron." },
    ]),
    ejercicio(4, "Cargar hasta un τ", "ε = 12 V, R = 2.0 MΩ, C = 1.5 μF, inicialmente descargado. Halla q e i en t = τ.", "rc", [
      { text: "τ = RC = (2.0×10⁶)(1.5×10⁻⁶) = 3.0 s." },
      { text: "Cε = 18 μC es la carga final, cuando t es muy grande." },
      { text: "En t = τ, q = Cε (1 − 1/e) = 11.4 μC.", tex: "q=11.4\\ \\mu\\mathrm{C}" },
      { text: "i = (ε / R) / e = 2.21 μA.", tex: "i=2.21\\ \\mu\\mathrm{A}" },
      { text: "Al arrancar, i era 6.00 μA. En un τ ya cayó al 37 %, y la carga va por el 63 %." },
    ]),
    ejercicio(5, "Descargar y ver la energía", "C = 2.0 μF, R = 2.0 MΩ, q0 = 20 μC, sin batería. Halla q, i y la energía inicial en t = τ.", "descarga", [
      { text: "τ = RC = 4.0 s. En un τ, toda exponencial que decae vale 1/e." },
      { text: "q = q0 / e = 7.36 μC.", tex: "q=q_0 e^{-1}" },
      { text: "i = −(q0 / τ) / e = −1.84 μA. El menos dice que salió, no que la carga sea negativa." },
      { text: "U0 = q0² / (2C) = 1.00×10⁻⁴ J.", tex: "U_0=1.00\\times10^{-4}\\ \\mathrm{J}" },
      { text: "Esa energía entera termina como calor en R. El capacitor vacío no se queda con nada." },
    ]),
  ],
};
