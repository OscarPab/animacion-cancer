export type Pantalla =
  | "entrar"
  | "inicio"
  | "pedido"
  | "menu"
  | "opciones"
  | "horario"
  | "sellos"
  | "galeria"
  | "graficas"
  | "historial"
  | "papelera"
  | "escritorio";

export type Paso = { texto: string; pantalla: Pantalla; foco?: string };

export type Capitulo = {
  id: string;
  titulo: string;
  pasos: Paso[];
};

export const capitulos: Capitulo[] = [
  {
    id: "AdminEntrar",
    titulo: "Cómo entrar",
    pasos: [
      { texto: "Abre laroute14.com/admin. Esa es la puerta del personal, no la del cliente.", pantalla: "entrar", foco: "titulo" },
      { texto: "Puedes entrar con Google o con usuario y contraseña. Las dos llegan al mismo panel.", pantalla: "entrar", foco: "google" },
      { texto: "La contraseña no se comparte ni se anota en un papel de la caja. Si alguien falla al entrar, queda anotado en el historial.", pantalla: "entrar", foco: "pass" },
      { texto: "En el celular el trabajo está en la barra de abajo. El botón rojo es el del día. «Más» abre el resto.", pantalla: "inicio", foco: "tabs" },
      { texto: "En una computadora el mismo menú queda fijo a la izquierda. Entras, trabajas y cierras sesión al terminar el turno.", pantalla: "escritorio", foco: "salir" },
    ],
  },
  {
    id: "AdminPedidos",
    titulo: "Inicio y pedidos",
    pasos: [
      { texto: "Al entrar ves el saludo del día y tres cifras. Cada cifra abre su lista: no son adorno.", pantalla: "inicio", foco: "kpis" },
      { texto: "El cliente arma el pedido en el menú y lo manda. Tú confirmas qué sí hay y a qué hora queda listo.", pantalla: "pedido", foco: "estado" },
      { texto: "Cada tarjeta dice hace cuánto llegó, qué pidió y el total. Lo más nuevo se atiende primero.", pantalla: "pedido", foco: "tarjeta" },
      { texto: "Los filtros de arriba separan pendientes, confirmados y no recogidos. El no recogido se pinta distinto para que no se pierda.", pantalla: "pedido", foco: "filtros" },
      { texto: "Un puntito rojo en la barra es un aviso nuevo. Ábrelo antes de seguir con otra cosa.", pantalla: "inicio", foco: "tabs" },
      { texto: "Si el pedido es para más tarde o para un evento, la tarjeta marca el día y la hora. No lo prepares como si fuera para ahora.", pantalla: "pedido", foco: "cuando" },
    ],
  },
  {
    id: "AdminMenu",
    titulo: "Menú y precios",
    pasos: [
      { texto: "Aquí se cambia lo que el cliente ve en el menú: foto, nombre, precio y si se puede pedir.", pantalla: "menu", foco: "item" },
      { texto: "Para corregir un precio, cambia el número y guarda. El signo de pesos ya está puesto.", pantalla: "menu", foco: "precio" },
      { texto: "El interruptor verde publica el platillo. Si lo apagas, desaparece del menú y nadie lo puede agregar.", pantalla: "menu", foco: "switch" },
      { texto: "Los platillos viven en categorías: baguettes, desayunos, pastas, café. El título de la categoría agrupa la lista.", pantalla: "menu", foco: "cat" },
      { texto: "Las opciones son las elecciones del cliente. En el desayuno, por ejemplo, huevos o chilaquiles. Se agregan como etiquetas.", pantalla: "opciones", foco: "opciones" },
      { texto: "Borrar no lo destruye. El platillo se va a la papelera y desde ahí se puede restaurar.", pantalla: "menu", foco: "borrar" },
    ],
  },
  {
    id: "AdminHorario",
    titulo: "Horario",
    pasos: [
      { texto: "Hay un renglón por día. Lo que guardes aquí es lo que la página le dice al cliente.", pantalla: "horario", foco: "lista" },
      { texto: "Dos campos: a qué hora abre y a qué hora cierra. De lunes a viernes el local abre de 9 a 5, y el sábado de 9 a 3.", pantalla: "horario", foco: "horas" },
      { texto: "El domingo está cerrado. Al marcar cerrado, las horas se atenúan y ya no se editan.", pantalla: "horario", foco: "cerrado" },
      { texto: "Si cierran antes por un evento, cambia ese día y guarda. La página pasa a decir cerrado cuando toque.", pantalla: "horario", foco: "guardar" },
      { texto: "Revisa el sitio público después de guardar. El horario de la página y el del panel tienen que decir lo mismo.", pantalla: "horario", foco: "lista" },
    ],
  },
  {
    id: "AdminSellos",
    titulo: "Tarjeta de sellos",
    pasos: [
      { texto: "La tarjeta del cliente junta 10 sellos. Uno por cada compra confirmada. El premio es un baguette de la casa.", pantalla: "sellos", foco: "tarjeta" },
      { texto: "En caja busca a la persona por su nombre. El buscador está pensado para usarse de pie, con el teléfono.", pantalla: "sellos", foco: "buscar" },
      { texto: "Suma el sello solo cuando la compra ya quedó confirmada. Un pedido pendiente todavía no cuenta.", pantalla: "sellos", foco: "sumar" },
      { texto: "Al llegar a 10, canjea el premio y la tarjeta vuelve a empezar. No dejes el premio sin marcarlo.", pantalla: "sellos", foco: "premio" },
      { texto: "Cada sello queda en el historial. Si alguien pregunta, se puede ver quién lo puso y cuándo.", pantalla: "historial", foco: "sello" },
    ],
  },
  {
    id: "AdminGaleria",
    titulo: "Galería",
    pasos: [
      { texto: "La galería del sitio sale de aquí: fotos del local y de los platillos.", pantalla: "galeria", foco: "grid" },
      { texto: "Toca elegir archivo, revisa la vista previa y guarda. Si la foto se ve mal, no la publiques.", pantalla: "galeria", foco: "archivo" },
      { texto: "En la cuadrícula acomodas o quitas una foto. Quitar también se puede deshacer desde la papelera.", pantalla: "galeria", foco: "quitar" },
      { texto: "Una foto clara y de cerca vende más que una oscura. Sube la del platillo que quieras empujar hoy.", pantalla: "galeria", foco: "grid" },
    ],
  },
  {
    id: "AdminMas",
    titulo: "Gráficas, historial y papelera",
    pasos: [
      { texto: "«Más» abre lo que no cabe en la barra: gráficas, historial, papelera, horario y galería.", pantalla: "inicio", foco: "mas" },
      { texto: "En gráficas eliges desde qué día hasta qué día. Las barras muestran el ritmo de pedidos.", pantalla: "graficas", foco: "rango" },
      { texto: "El historial es la bitácora: quién creó, quién borró, quién restauró, quién puso un sello y quién falló al entrar.", pantalla: "historial", foco: "lista" },
      { texto: "La papelera guarda lo borrado. Restaurar lo devuelve a su lugar. Úsala antes de volver a capturar algo.", pantalla: "papelera", foco: "restaurar" },
      { texto: "Al cerrar el turno, sal de la cuenta. Un celular compartido no se queda con el panel abierto.", pantalla: "inicio", foco: "salir" },
    ],
  },
];
