"use client";

import { JSX } from "react/jsx-runtime";
import { useCountUp } from "../../hooks/use-count-up";

interface AnimatedNumberProps {
  value: number;
  formatter?: (value: number) => string;
  duration?: number;
  decimals?: number;
}

export function AnimatedNumber({
  value,
  formatter = (currentValue) => currentValue.toLocaleString("en-US"),
  duration = 700,
  decimals = 0,
}: AnimatedNumberProps): JSX.Element {
  const animatedValue = useCountUp(value, {
    duration,
    decimals,
  });

  return <span>{formatter(animatedValue)}</span>;
}
