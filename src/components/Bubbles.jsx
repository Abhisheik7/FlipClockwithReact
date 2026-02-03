import { useMemo } from 'react';
import './FlipClock.css';

const Bubbles = () => {
    const bubbles = useMemo(() => Array.from({ length: 25 }).map((_, i) => ({
        id: i,
        size: Math.random() * 20 + 5, // Tiny: 5px - 25px
        left: Math.random() * 100, 
        duration: Math.random() * 10 + 10, // 10s - 20s
        delay: Math.random() * 8
    })), []);

    return (
        <div className="bubbles-container">
            {bubbles.map(b => (
                <div 
                    key={b.id} 
                    className="bubble"
                    style={{
                        width: `${b.size}px`,
                        height: `${b.size}px`,
                        left: `${b.left}%`,
                        animationDuration: `${b.duration}s`,
                        animationDelay: `${b.delay}s`
                    }}
                />
            ))}
        </div>
    );
};

export default Bubbles;
