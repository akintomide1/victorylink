import { useRef } from "react";
import { useGsapReveal } from "./useGsapReveal";

export function usePageMotion() {
  const ref = useRef(null);
  useGsapReveal(ref);
  return ref;
}