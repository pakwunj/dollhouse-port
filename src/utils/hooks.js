import { useEffect } from "react";

// Calls handlers on key presses, e.g. useKeys({ Escape: close, ArrowRight: next })
export function useKeys(map) {
  useEffect(() => {
    const onKey = (e) => map[e.key]?.(e);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });
}
