import { useEffect, useState } from "react";

function AnimatedCounter({ value, duration = 900, suffix = "" }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let frame;
    const startTime = performance.now();

    const update = (currentTime) => {
      const progress = Math.min((currentTime - startTime) / duration, 1);
      setDisplayValue(Math.round(value * progress));

      if (progress < 1) {
        frame = requestAnimationFrame(update);
      }
    };

    frame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frame);
  }, [duration, value]);

  return (
    <span>
      {displayValue.toLocaleString()} {suffix}
    </span>
  );
}

export default AnimatedCounter;
