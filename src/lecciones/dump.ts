import { cap27 } from "./caps/cap27";
import { cap28 } from "./caps/cap28";
import { cap29 } from "./caps/cap29";
import { cap30 } from "./caps/cap30";
import { cap31 } from "./caps/cap31";
import { cap32 } from "./caps/cap32";
import { cap33 } from "./caps/cap33";
import { cap34 } from "./caps/cap34";
import { cap35 } from "./caps/cap35";

const all = [cap27, cap28, cap29, cap30, cap31, cap32, cap33, cap34, cap35];
const out = all.map((lec) => ({
  cap: lec.cap,
  titulo: lec.titulo,
  slides: lec.slides.map((s) => ({
    title: s.title,
    lead: s.lead ?? "",
    steps: s.steps.map((st) => st.text),
  })),
}));
console.log(JSON.stringify(out));
