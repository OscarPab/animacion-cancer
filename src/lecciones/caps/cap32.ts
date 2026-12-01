import { concepto, ejercicio, portada, type Leccion } from "../types";

export const cap32: Leccion = {
  cap: 32,
  bloque: "Corriente y circuitos",
  titulo: "Corriente y resistencia",
  slides: [
    portada("Las cargas, por fin, se mueven sin parar", "Hace falta un campo dentro del conductor. Ya no estamos en equilibrio. Ejercicios originales.", "deriva", [
      { text: "Corriente, densidad y velocidad de arrastre" },
      { text: "Resistencia y resistividad" },
      { text: "La ley de Ohm y los choques con la red" },
      { text: "Potencia y efecto Joule" },
    ]),
    concepto("Corriente no es la velocidad de un electrón", "deriva", [
      { text: "i es la carga neta que cruza una sección por segundo. 1 A = 1 C/s.", tex: "i=dq/dt" },
      { text: "Por convención, i va en el sentido en que se moverían cargas positivas." },
      { text: "La densidad j cumple i = ∫ j · dA, y j = n q vd.", tex: "\\mathbf{j}=nq\\mathbf{v}_d" },
      { text: "vd es milímetros por segundo. El electrón zigzaguea muchísimo más rápido, pero casi sin avance neto." },
    ]),
    concepto("Resistencia y resistividad", "ohm", [
      { text: "R = V / i, en ohms. Es del objeto: largo, grueso y de qué está hecho.", tex: "R=\\rho L/A" },
      { text: "ρ es del material. E = ρ j, y la conductividad es 1/ρ." },
      { text: "En los metales, ρ sube casi lineal con la temperatura.", tex: "\\rho-\\rho_0=\\rho_0\\bar\\alpha(T-T_0)" },
      { text: "Si estiras un alambre y el volumen se conserva, L sube, A baja y R sube como el cuadrado." },
    ]),
    concepto("Ohm y el modelo de los choques", "rhoT", [
      { text: "Un material es óhmico si R no depende del valor ni del signo de V. La gráfica i–V es una recta." },
      { text: "El campo acelera a los electrones y la red los frena cada tiempo medio τ." },
      { text: "De ese equilibrio sale una resistividad constante.", tex: "\\rho=m/(ne^2\\tau)" },
      { text: "Si τ baja porque la red vibra más, ρ sube. Por eso un metal caliente resiste más." },
    ]),
    concepto("A dónde se va la energía", "joule", [
      { text: "Una carga que baja una diferencia V entrega energía. La potencia es i V.", tex: "P=iV" },
      { text: "En un resistor, toda esa potencia se vuelve energía interna.", tex: "P=i^2 R=V^2/R" },
      { text: "Las tres formas son la misma solo si se cumple V = i R." },
      { text: "Una batería ideal entrega i ε. El resistor la disipa. No es la misma pieza." },
    ]),
    concepto("Lo que conviene mirar primero", "deriva", [
      { text: "¿Te piden una velocidad microscópica? Usa j = n e vd." },
      { text: "¿Te piden ohms de un cable? Usa ρ L / A y cuida el área, no el diámetro." },
      { text: "¿Te piden calor? Integra la potencia en el tiempo: energía = P t si P es constante." },
      { text: "El área entra como π r². Si te dan el diámetro, primero se saca el radio." },
    ]),
    ejercicio(1, "Qué tan lento avanza el electrón", "Cobre, n = 8.47×10²⁸ m⁻³, diámetro 1.6 mm, corriente 5.0 A. Halla vd.", "deriva", [
      { text: "El radio es 0.80 mm. A = π r² = 2.01×10⁻⁶ m²." },
      { text: "j = i / A = 2.49×10⁶ A/m²." },
      { text: "Para electrones, q = e. vd = j / (n e).", tex: "v_d=j/(ne)" },
      { text: "vd = 1.83×10⁻⁴ m/s.", tex: "v_d=1.83\\times10^{-4}\\ \\mathrm{m/s}" },
      { text: "Unos 0.2 mm cada segundo. La lámpara enciende al instante porque el campo se establece en todo el cable, no porque el electrón vuele." },
    ]),
    ejercicio(2, "Un alambre, y el mismo alambre estirado", "Cobre, ρ = 1.72×10⁻⁸ Ω·m, largo 2.0 m, diámetro 0.50 mm. Luego se estira al doble, sin perder volumen.", "ohm", [
      { text: "Radio 0.25 mm. A = 1.96×10⁻⁷ m²." },
      { text: "R = ρ L / A = 0.175 Ω.", tex: "R=\\rho L/A" },
      { text: "Al doble de largo y mismo volumen, el área cae a la mitad." },
      { text: "R' = ρ (2L) / (A/2) = 4 R = 0.701 Ω.", tex: "R'=0.701\\ \\Omega" },
      { text: "El factor 4 es general: duplicar el largo a volumen constante cuadruplica la resistencia." },
    ]),
    ejercicio(3, "El cobre se calienta", "El mismo cobre tiene ρ = 1.72×10⁻⁸ Ω·m a 20 °C y α = 3.9×10⁻³ °C⁻¹. Halla ρ a 120 °C.", "rhoT", [
      { text: "El modelo lineal usa el incremento de temperatura, no la temperatura absoluta." },
      { text: "ΔT = 100 °C." },
      { text: "ρ = ρ0 (1 + α ΔT) = ρ0 (1 + 0.39).", tex: "\\rho=\\rho_0(1+\\bar\\alpha\\Delta T)" },
      { text: "ρ = 2.39×10⁻⁸ Ω·m.", tex: "\\rho=2.39\\times10^{-8}\\ \\Omega\\cdot\\mathrm{m}" },
      { text: "Subió 39 %. Un cable caliente no tiene la resistencia que dice la tabla a 20 °C." },
    ]),
    ejercicio(4, "Calor en un minuto", "Un resistor de 18 Ω se conecta a 12 V. Halla i, la potencia y la energía en 60 s.", "joule", [
      { text: "Es óhmico: i = V / R = 12 / 18 = 0.667 A." },
      { text: "P = V² / R = 144 / 18 = 8.00 W.", tex: "P=V^2/R" },
      { text: "También i² R = (0.667)² (18) = 8.00 W. Las dos rutas coinciden." },
      { text: "En un minuto, E = P t = 8.00 × 60 = 480 J.", tex: "E=480\\ \\mathrm{J}" },
      { text: "Esos 480 J calientan el resistor y, al final, el aire. No se guardan como energía potencial." },
    ]),
    ejercicio(5, "Del campo a la corriente", "Dentro de un material, E = 0.120 V/m y ρ = 1.50×10⁻⁶ Ω·m. La sección es 2.0 mm². Halla j e i.", "ohm", [
      { text: "La forma local de la ley de Ohm no necesita el largo del objeto.", tex: "j=E/\\rho" },
      { text: "j = 0.120 / 1.50×10⁻⁶ = 8.00×10⁴ A/m²." },
      { text: "2.0 mm² = 2.0×10⁻⁶ m²." },
      { text: "i = j A = 0.160 A.", tex: "i=0.160\\ \\mathrm{A}" },
      { text: "j es grande y i es modesta porque el alambre es delgado. No hay que confundir las dos." },
    ]),
  ],
};
