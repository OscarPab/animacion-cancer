import React, { useMemo } from "react";
import katex from "katex";

export const Tex: React.FC<{ tex: string; display?: boolean; size?: number }> = ({ tex, display = false, size = 28 }) => {
  const html = useMemo(
    () => katex.renderToString(tex, { throwOnError: false, displayMode: display, output: "html" }),
    [tex, display],
  );
  return <span className="tex" style={{ fontSize: size, color: "#f4efe4" }} dangerouslySetInnerHTML={{ __html: html }} />;
};
