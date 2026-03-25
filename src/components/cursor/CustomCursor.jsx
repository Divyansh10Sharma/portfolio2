import { useEffect, useRef, useState } from 'react';
import useMousePosition from '../../hooks/useMousePosition';

export default function CustomCursor() {
    const { x, y } = useMousePosition();
    const blobRef = useRef(null);
    const dotRef = useRef(null);
    const [hovered, setHovered] = useState(false);
    const [clicked, setClicked] = useState(false);

    useEffect(() => {
        const blob = blobRef.current;
        if (!blob) return;

        let currentX = x;
        let currentY = y;
        let animFrame;

        const lerp = (a, b, t) => a + (b - a) * t;

        const animate = () => {
            currentX = lerp(currentX, x, 0.12);
            currentY = lerp(currentY, y, 0.12);

            blob.style.transform = `translate(${currentX - 20}px, ${currentY - 20}px)`;
            animFrame = requestAnimationFrame(animate);
        };

        animFrame = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(animFrame);
    }, [x, y]);

    useEffect(() => {
        if (dotRef.current) {
            dotRef.current.style.transform = `translate(${x - 3}px, ${y - 3}px)`;
        }
    }, [x, y]);

    useEffect(() => {
        const handleOver = (e) => {
            if (e.target.closest('a, button, [data-hover]')) {
                setHovered(true);
            }
        };
        const handleOut = (e) => {
            if (e.target.closest('a, button, [data-hover]')) {
                setHovered(false);
            }
        };
        const handleDown = () => setClicked(true);
        const handleUp = () => setClicked(false);

        document.addEventListener('mouseover', handleOver);
        document.addEventListener('mouseout', handleOut);
        document.addEventListener('mousedown', handleDown);
        document.addEventListener('mouseup', handleUp);

        return () => {
            document.removeEventListener('mouseover', handleOver);
            document.removeEventListener('mouseout', handleOut);
            document.removeEventListener('mousedown', handleDown);
            document.removeEventListener('mouseup', handleUp);
        };
    }, []);

    return (
        <>
            {/* Lagging blob */}
            <div
                ref={blobRef}
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: hovered ? '56px' : '40px',
                    height: hovered ? '56px' : '40px',
                    marginTop: hovered ? '-8px' : '0',
                    marginLeft: hovered ? '-8px' : '0',
                    background: hovered
                        ? 'rgba(200, 240, 96, 0.15)'
                        : 'rgba(200, 240, 96, 0.08)',
                    border: `1px solid ${hovered ? '#c8f060' : 'rgba(200, 240, 96, 0.3)'}`,
                    borderRadius: clicked ? '6px' : hovered ? '12px' : '50%',
                    pointerEvents: 'none',
                    zIndex: 9999,
                    transition: 'width 0.3s ease, height 0.3s ease, border-radius 0.3s ease, background 0.3s ease, border 0.3s ease, margin 0.3s ease',
                    backdropFilter: hovered ? 'blur(4px)' : 'none',
                    mixBlendMode: 'normal',
                }}
            />

            {/* Instant dot */}
            <div
                ref={dotRef}
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '6px',
                    height: '6px',
                    background: '#c8f060',
                    borderRadius: '50%',
                    pointerEvents: 'none',
                    zIndex: 10000,
                    transition: 'transform 0s',
                }}
            />
        </>
    );
}