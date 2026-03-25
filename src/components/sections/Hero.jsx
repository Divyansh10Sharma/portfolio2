import { useEffect, useRef, useState } from 'react';

const ROLES = [
    'Full-Stack Engineer',
    'React & Node.js Dev',
    'Health Tech Builder',
    'Product-Minded Dev',
    'Open to Remote Roles',
];

export default function Hero() {
    const [roleIndex, setRoleIndex] = useState(0);
    const [displayed, setDisplayed] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);
    const [charIndex, setCharIndex] = useState(0);
    const canvasRef = useRef(null);
    const animRef = useRef(null);

    // Typewriter effect
    useEffect(() => {
        const current = ROLES[roleIndex];

        const timeout = setTimeout(() => {
            if (!isDeleting) {
                setDisplayed(current.slice(0, charIndex + 1));
                setCharIndex((c) => c + 1);

                if (charIndex + 1 === current.length) {
                    setTimeout(() => setIsDeleting(true), 1800);
                }
            } else {
                setDisplayed(current.slice(0, charIndex - 1));
                setCharIndex((c) => c - 1);

                if (charIndex - 1 === 0) {
                    setIsDeleting(false);
                    setRoleIndex((r) => (r + 1) % ROLES.length);
                }
            }
        }, isDeleting ? 40 : 80);

        return () => clearTimeout(timeout);
    }, [charIndex, isDeleting, roleIndex]);

    // Aurora canvas
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        let width = (canvas.width = window.innerWidth);
        let height = (canvas.height = window.innerHeight);

        const onResize = () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        };
        window.addEventListener('resize', onResize);

        // Aurora blobs
        const blobs = [
            { x: width * 0.2, y: height * 0.3, r: 400, color: [80, 200, 120], speed: 0.0004, phase: 0 },
            { x: width * 0.7, y: height * 0.5, r: 380, color: [50, 160, 220], speed: 0.0003, phase: 2 },
            { x: width * 0.5, y: height * 0.7, r: 350, color: [160, 80, 240], speed: 0.0005, phase: 4 },
            { x: width * 0.85, y: height * 0.2, r: 300, color: [200, 240, 60], speed: 0.0004, phase: 1 },
        ];

        let t = 0;

        const draw = () => {
            ctx.clearRect(0, 0, width, height);

            blobs.forEach((blob) => {
                const bx = blob.x + Math.sin(t * blob.speed * 1000 + blob.phase) * 120;
                const by = blob.y + Math.cos(t * blob.speed * 800 + blob.phase) * 80;

                const grad = ctx.createRadialGradient(bx, by, 0, bx, by, blob.r);
                const [r, g, b] = blob.color;
                grad.addColorStop(0, `rgba(${r},${g},${b},0.18)`);
                grad.addColorStop(0.5, `rgba(${r},${g},${b},0.06)`);
                grad.addColorStop(1, `rgba(${r},${g},${b},0)`);

                ctx.fillStyle = grad;
                ctx.beginPath();
                ctx.arc(bx, by, blob.r, 0, Math.PI * 2);
                ctx.fill();
            });

            t += 16;
            animRef.current = requestAnimationFrame(draw);
        };

        draw();

        return () => {
            cancelAnimationFrame(animRef.current);
            window.removeEventListener('resize', onResize);
        };
    }, []);

    return (
        <section
            style={{ fontFamily: 'var(--font-mono)' }}
            className="relative min-h-screen w-full overflow-hidden flex flex-col justify-between"
        >
            {/* Aurora background */}
            <canvas
                ref={canvasRef}
                style={{
                    position: 'absolute',
                    inset: 0,
                    zIndex: 0,
                    opacity: 0.85,
                    filter: 'blur(60px)',
                }}
            />

            {/* Noise grain overlay */}
            <div
                style={{
                    position: 'absolute',
                    inset: 0,
                    zIndex: 1,
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
                    opacity: 0.035,
                    mixBlendMode: 'overlay',
                }}
            />

            {/* Top nav bar */}
            <div
                style={{ zIndex: 10 }}
                className="relative flex justify-between items-center px-8 pt-8 text-xs tracking-widest uppercase"
            >
                <span style={{ color: 'var(--color-muted)' }}>Divyansh Sharma</span>
                <div style={{ color: 'var(--color-muted)' }} className="flex gap-8">
                    <a data-hover="true" href="#about" className="hover:text-white transition-colors duration-200">About</a>
                    <a data-hover="true" href="#projects" className="hover:text-white transition-colors duration-200">Projects</a>
                    <a data-hover="true" href="#contact" className="hover:text-white transition-colors duration-200">Contact</a>
                </div>
            </div>

            {/* Main hero content */}
            <div style={{ zIndex: 10 }} className="relative flex-1 flex items-center px-8 md:px-16">
                <div className="w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-end">

                    {/* Left — big name */}
                    <div className="md:col-span-8">
                        {/* Issue tag */}
                        <div
                            className="inline-flex items-center gap-2 mb-8 px-3 py-1 text-xs tracking-widest uppercase"
                            style={{
                                border: '1px solid var(--color-border)',
                                color: 'var(--color-muted)',
                            }}
                        >
                            <span
                                style={{
                                    width: '6px',
                                    height: '6px',
                                    borderRadius: '50%',
                                    background: 'var(--color-accent)',
                                    display: 'inline-block',
                                    animation: 'pulse 2s ease-in-out infinite',
                                }}
                            />
                            Available for remote roles
                        </div>

                        <h1
                            style={{
                                fontFamily: 'var(--font-display)',
                                fontSize: 'clamp(56px, 10vw, 140px)',
                                lineHeight: 0.92,
                                letterSpacing: '-0.02em',
                                color: 'var(--color-text)',
                            }}
                        >
                            {`<div>`}
                            <br />
                            <span style={{ color: 'var(--color-muted)' }}>yansh.</span>
                        </h1>
                    </div>

                    {/* Right — role + description */}
                    <div className="md:col-span-4 pb-2">
                        {/* Typewriter role */}
                        <div
                            className="mb-6"
                            style={{
                                fontFamily: 'var(--font-mono)',
                                fontSize: '13px',
                                color: 'var(--color-accent)',
                                letterSpacing: '0.05em',
                                minHeight: '20px',
                            }}
                        >
                            {displayed}
                            <span
                                style={{
                                    display: 'inline-block',
                                    width: '2px',
                                    height: '14px',
                                    background: 'var(--color-accent)',
                                    marginLeft: '2px',
                                    verticalAlign: 'middle',
                                    animation: 'blink 1s step-end infinite',
                                }}
                            />
                        </div>

                        <p
                            style={{
                                color: 'var(--color-muted)',
                                fontSize: '13px',
                                lineHeight: 1.7,
                                maxWidth: '280px',
                            }}
                        >
                            2 years building health-tech products. React, Node, Python, React Native. Based in Delhi — working globally.
                        </p>

                        <div className="flex gap-4 mt-8">
                            <a
                                data-hover="true"
                                href="#projects"
                                style={{
                                    background: 'var(--color-accent)',
                                    color: '#0a0a0a',
                                    padding: '10px 24px',
                                    fontSize: '12px',
                                    letterSpacing: '0.08em',
                                    textTransform: 'uppercase',
                                    fontWeight: 500,
                                    display: 'inline-block',
                                    transition: 'opacity 0.2s',
                                }}
                                onMouseEnter={(e) => (e.target.style.opacity = '0.8')}
                                onMouseLeave={(e) => (e.target.style.opacity = '1')}
                            >
                                View Work
                            </a>
                            <a
                                data-hover="true"
                                href="#contact"
                                style={{
                                    border: '1px solid var(--color-border)',
                                    color: 'var(--color-muted)',
                                    padding: '10px 24px',
                                    fontSize: '12px',
                                    letterSpacing: '0.08em',
                                    textTransform: 'uppercase',
                                    display: 'inline-block',
                                    transition: 'color 0.2s, border-color 0.2s',
                                }}
                                onMouseEnter={(e) => {
                                    e.target.style.color = 'var(--color-text)';
                                    e.target.style.borderColor = 'var(--color-muted)';
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.color = 'var(--color-muted)';
                                    e.target.style.borderColor = 'var(--color-border)';
                                }}
                            >
                                Say Hello
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom bar */}
            <div
                style={{ zIndex: 10, borderTop: '1px solid var(--color-border)' }}
                className="relative flex justify-between items-center px-8 py-4 text-xs"
            >
                <span style={{ color: 'var(--color-muted)', letterSpacing: '0.08em' }}>
                    © 2025 — Portfolio
                </span>
                <div style={{ color: 'var(--color-muted)' }} className="flex gap-6 tracking-widest uppercase text-xs">
                    <a data-hover="true" href="https://github.com" className="hover:text-white transition-colors">GitHub</a>
                    <a data-hover="true" href="https://linkedin.com" className="hover:text-white transition-colors">LinkedIn</a>
                    <a data-hover="true" href="https://instagram.com/divyansh.wtf" className="hover:text-white transition-colors">Instagram</a>
                </div>
            </div>

            <style>{`
                @keyframes blink {
                    0%, 100% { opacity: 1; }
                    50% { opacity: 0; }
                }
                @keyframes pulse {
                    0%, 100% { opacity: 1; }
                    50% { opacity: 0.3; }
                }
            `}</style>
        </section>
    );
}