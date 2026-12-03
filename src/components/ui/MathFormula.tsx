"use client";

import { useMemo } from "react";
import katex from "katex";

interface MathFormulaProps {
  latex: string;
  display?: boolean;
  className?: string;
}

export function MathFormula({ latex, display = false, className = "" }: MathFormulaProps) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode: display,
        throwOnError: true,
        strict: false,
      });
    } catch {
      return null;
    }
  }, [latex, display]);

  if (html === null) {
    return <span className={className}>{latex}</span>;
  }

  return (
    <span
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
