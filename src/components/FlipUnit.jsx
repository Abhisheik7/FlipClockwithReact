import { useEffect, useState } from 'react';

export default function FlipUnit({ value, label }) {
  const [prev, setPrev] = useState(value);
  const [flipping, setFlipping] = useState(false);

  useEffect(() => {
    if (value !== prev) {
      setFlipping(true);

      const timeout = setTimeout(() => {
        setPrev(value);
        setFlipping(false);
      }, 600);

      return () => clearTimeout(timeout);
    }
  }, [value, prev]);

  return (
    <div className="flip-unit">
      <div className="label">{label}</div>

      <div className={`card ${flipping ? 'flipping' : ''}`}>
        <div className="card-face card-face--upper">
          <span className="digit">{value}</span>
        </div>

        <div className="card-face card-face--lower">
          <span className="digit">{prev}</span>
        </div>

        <div className="card-anim card-anim--top">
          <span className="digit">{prev}</span>
        </div>

        <div className="card-anim card-anim--bottom">
          <span className="digit">{value}</span>
        </div>
      </div>
    </div>
  );
}
