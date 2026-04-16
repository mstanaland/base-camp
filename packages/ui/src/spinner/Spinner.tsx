import * as React from "react";
import { cx } from "class-variance-authority";

import styles from "./Spinner.module.css";

const spinnerSizes = [12, 16, 20, 24, 28, 32, 40, 48] as const;
type SpinnerSize = (typeof spinnerSizes)[number];

export interface SpinnerProps {
  size?: SpinnerSize;
  color?: string;
  className?: string;
  "aria-label"?: string;
}

function isValidSpinnerSize(size: unknown): size is SpinnerSize {
  if (typeof size !== "number") return false;
  return spinnerSizes.includes(size as SpinnerSize);
}

export function Spinner({
  size: sizeProp = 24,
  color = "currentColor",
  className,
  "aria-label": ariaLabel = "Loading",
}: SpinnerProps) {
  const iconRef = React.useRef<SVGSVGElement>(null);
  const size = isValidSpinnerSize(sizeProp) ? sizeProp : 24;

  React.useEffect(() => {
    const duration = 800;

    const animation = iconRef.current?.animate(
      [{ transform: "rotate(0deg)" }, { transform: "rotate(360deg)" }],
      {
        duration,
        iterations: Infinity,
        easing: "linear",
      },
    );

    if (animation) {
      const currentTime = document.timeline.currentTime as number;
      // Snap startTime back to the most recent cycle boundary
      animation.startTime = currentTime - (currentTime % duration);
    }

    return () => {
      animation?.cancel();
    };
  }, []);

  const visualStrokeWidth = size > 40 ? 2.5 : size < 20 ? 1.5 : 2;
  const strokeWidth = (24 / size) * visualStrokeWidth;

  return (
    <div className={cx(styles.Spinner, className)} role="status" aria-label={ariaLabel}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        ref={iconRef}
        className={styles.icon}
        shapeRendering="geometricPrecision"
      >
        <circle
          cx="12"
          cy="12"
          r="10"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray="52 9999"
        />
      </svg>
    </div>
  );
}
