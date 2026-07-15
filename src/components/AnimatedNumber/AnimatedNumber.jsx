import { useState, useEffect } from 'react';
import './AnimatedNumber.css';

export default function AnimatedNumber({ value }) {
  const [current, setCurrent] = useState(value);
  const [previous, setPrevious] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (value !== current) {
      setPrevious(current);
      setCurrent(value);
      setIsAnimating(true);
    }
  }, [value, current]);

  const handleAnimationEnd = () => {
    setIsAnimating(false);
    setPrevious(null);
  };

  return (
    <div className="animated-number-container">
      {isAnimating && previous !== null ? (
        <>
          <span className="number old-number" onAnimationEnd={handleAnimationEnd}>
            {previous}
          </span>
          <span className="number new-number">
            {current}
          </span>
        </>
      ) : (
        <span className="number static-number">
          {current}
        </span>
      )}
    </div>
  );
}
