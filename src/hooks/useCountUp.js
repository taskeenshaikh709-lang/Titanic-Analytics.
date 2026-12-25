import { useEffect, useState } from 'react';

export function useCountUp(target, active = true, duration = 1100, decimals = 0) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active || !Number.isFinite(Number(target))) {
      return;
    }

    const numericTarget = Number(target);
    let frameId = 0;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = numericTarget * eased;
      setValue(Number(current.toFixed(decimals)));

      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      } else {
        setValue(numericTarget);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [target, active, duration, decimals]);

  return value;
}
