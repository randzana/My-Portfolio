import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import './CursorGlow.css';

export default function CursorGlow() {
    const rawX = useMotionValue(-1000);
    const rawY = useMotionValue(-1000);

    const fastSpring = { stiffness: 800, damping: 60, mass: 0.4 };
    const slowSpring = { stiffness: 160, damping: 32, mass: 0.9 };

    const x1 = useSpring(rawX, fastSpring);
    const y1 = useSpring(rawY, fastSpring);
    const x2 = useSpring(rawX, slowSpring);
    const y2 = useSpring(rawY, slowSpring);

    const isHovering = useRef(false);
    const dotRef = useRef(null);
    const ringRef = useRef(null);

    useEffect(() => {
        const handleMove = e => {
            rawX.set(e.clientX);
            rawY.set(e.clientY);
        };

        const handleEnter = e => {
            if (e.target.closest('a, button, [role="button"], input, textarea, select, label')) {
                isHovering.current = true;
                dotRef.current?.classList.add('is-hovering');
                ringRef.current?.classList.add('is-hovering');
            }
        };

        const handleLeave = e => {
            if (e.target.closest('a, button, [role="button"], input, textarea, select, label')) {
                isHovering.current = false;
                dotRef.current?.classList.remove('is-hovering');
                ringRef.current?.classList.remove('is-hovering');
            }
        };

        window.addEventListener('pointermove', handleMove, { passive: true });
        document.addEventListener('pointerover', handleEnter, { passive: true });
        document.addEventListener('pointerout', handleLeave, { passive: true });
        return () => {
            window.removeEventListener('pointermove', handleMove);
            document.removeEventListener('pointerover', handleEnter);
            document.removeEventListener('pointerout', handleLeave);
        };
    }, [rawX, rawY]);

    return (
        <>
            <motion.div
                ref={dotRef}
                className="cursor-dot"
                style={{ x: x1, y: y1 }}
            />
            <motion.div
                ref={ringRef}
                className="cursor-ring"
                style={{ x: x2, y: y2 }}
            />
        </>
    );
}
