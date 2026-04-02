import { useEffect, useState } from 'react';

/**
 * Animated number counting component
 */
export default function CountUp({ value, duration = 1500, style = {} }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp = null;
    let animationFrame;
    const finalVal = typeof value === 'string' ? parseFloat(value.replace(/[^0-9.-]+/g, '')) : value;

    if (isNaN(finalVal)) {
      setCount(value);
      return;
    }

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Easing out cubic: 1 - Math.pow(1 - t, 3)
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      
      setCount(Math.floor(easeProgress * finalVal));
      
      if (progress < 1) {
        animationFrame = window.requestAnimationFrame(step);
      } else {
        setCount(finalVal);
      }
    };

    animationFrame = window.requestAnimationFrame(step);
    
    return () => {
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, [value, duration]);

  return <span style={style}>{count}</span>;
}
