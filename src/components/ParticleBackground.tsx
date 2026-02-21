import { useEffect, useRef } from 'react';

const ParticleBackground = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let particles: { x: number; y: number; s: number; sx: number; sy: number; color: string; life: number; maxLife: number }[] = [];
        let animationFrameId: number;

        const colors = ['#00f3ff', '#b026ff', '#ff007f'];

        const setCanvasSize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        const createParticle = () => {
            return {
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                s: Math.random() * 2 + 1,
                sx: (Math.random() - 0.5) * 0.5,
                sy: (Math.random() - 0.5) * 0.5,
                color: colors[Math.floor(Math.random() * colors.length)],
                life: 0,
                maxLife: Math.random() * 100 + 100,
            };
        };

        const initParticles = () => {
            particles = [];
            const particleCount = window.innerWidth < 768 ? 40 : 100;
            for (let i = 0; i < particleCount; i++) {
                particles.push(createParticle());
            }
        };

        const drawParticles = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Draw grid
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.02)';
            ctx.lineWidth = 1;

            const gridSize = 50;
            const t = Date.now() * 0.01;
            const offsetX = t % gridSize;
            const offsetY = t % gridSize;

            ctx.beginPath();
            for (let x = offsetX; x < canvas.width; x += gridSize) {
                ctx.moveTo(x, 0);
                ctx.lineTo(x, canvas.height);
            }
            for (let y = offsetY; y < canvas.height; y += gridSize) {
                ctx.moveTo(0, y);
                ctx.lineTo(canvas.width, y);
            }
            ctx.stroke();

            // Draw Particles
            particles.forEach((p, index) => {
                p.x += p.sx;
                p.y += p.sy;

                p.life++;

                if (p.x < 0 || p.x > canvas.width || p.y < 0 || p.y > canvas.height || p.life >= p.maxLife) {
                    particles[index] = createParticle();
                    particles[index].life = 0;
                }

                const opacity = Math.sin((p.life / p.maxLife) * Math.PI);

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.s, 0, Math.PI * 2);
                ctx.fillStyle = p.color;
                ctx.globalAlpha = opacity * 0.8;
                ctx.fill();
                ctx.shadowBlur = 10;
                ctx.shadowColor = p.color;
            });

            ctx.globalAlpha = 1;
            ctx.shadowBlur = 0;
            animationFrameId = requestAnimationFrame(drawParticles);
        };

        setCanvasSize();
        initParticles();
        drawParticles();

        window.addEventListener('resize', () => {
            setCanvasSize();
            initParticles();
        });

        return () => {
            window.removeEventListener('resize', setCanvasSize);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed top-0 left-0 w-full h-full pointer-events-none z-0"
        />
    );
};

export default ParticleBackground;
