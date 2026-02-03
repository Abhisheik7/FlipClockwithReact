import { useEffect, useRef } from 'react';

const ParticleBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    class Particle {
      constructor() {
        this.reset();
        this.y = Math.random() * canvas.height; // Spread initially
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + 10;
        this.size = Math.random() * 2 + 1;
        this.speedY = Math.random() * 0.5 + 0.1; // Slow rising
        this.speedX = Math.random() * 0.4 - 0.2; // Slight drift
        this.opacity = 0;
        this.fadeState = 'in'; // in, hold, out
      }

      update() {
        this.y -= this.speedY;
        this.x += this.speedX;

        // Fate logic
        if (this.fadeState === 'in') {
           this.opacity += 0.005;
           if (this.opacity >= 0.5) this.fadeState = 'hold';
        } else if (this.fadeState === 'hold') {
           if (this.y < canvas.height * 0.8 && Math.random() > 0.99) this.fadeState = 'out';
        } else {
           this.opacity -= 0.005;
        }

        if (this.y < -10 || this.opacity <= 0) {
          this.reset();
        }
      }

      draw() {
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.max(0, this.opacity)})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const init = () => {
      particles = [];
      const count = window.innerWidth < 768 ? 30 : 60;
      for (let i = 0; i < count; i++) {
        particles.push(new Particle());
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.update();
        p.draw();
      });
      animationFrameId = requestAnimationFrame(animate);
    };

    resizeCanvas();
    init();
    animate();

    window.addEventListener('resize', () => {
      resizeCanvas();
      init();
    });

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0, left: 0, width: '100%', height: '100%',
        zIndex: 0, pointerEvents: 'none'
      }}
    />
  );
};

export default ParticleBackground;
