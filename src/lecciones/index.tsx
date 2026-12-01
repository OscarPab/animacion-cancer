import React from "react";
import { framesDe, Lesson } from "./Lesson";
import { type Leccion } from "./types";
import { cap27 } from "./caps/cap27";
import { cap28 } from "./caps/cap28";
import { cap29 } from "./caps/cap29";
import { cap30 } from "./caps/cap30";
import { cap31 } from "./caps/cap31";
import { cap32 } from "./caps/cap32";
import { cap33 } from "./caps/cap33";
import { cap34 } from "./caps/cap34";
import { cap35 } from "./caps/cap35";

export const lecciones: Leccion[] = [cap27, cap28, cap29, cap30, cap31, cap32, cap33, cap34, cap35];

export const leccionComps = lecciones.map((lec) => {
  const Comp: React.FC = () => <Lesson {...lec} />;
  return { id: `Cap${lec.cap}`, component: Comp, frames: framesDe(lec.cap, lec.slides), titulo: lec.titulo };
});
