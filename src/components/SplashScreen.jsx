import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './SplashScreen.css';

const LETTERS = 'RAND'.split('');
const SURNAME = 'ZANA'.split('');

export default function SplashScreen({ onDone }) {
    const [phase, setPhase] = useState('enter'); // enter → hold → exit
    const [progress, setProgress] = useState(0);
    const rafRef = useRef(null);
    const startRef = useRef(null);
    const DURATION = 2600;

    useEffect(() => {
        startRef.current = performance.now();

        function tick(now) {
            const elapsed = now - startRef.current;
            const p = Math.min(elapsed / DURATION, 1);
            setProgress(p);
            if (p < 1) {
                rafRef.current = requestAnimationFrame(tick);
            } else {
                setTimeout(() => {
                    setPhase('exit');
                    setTimeout(onDone, 900);
                }, 300);
            }
        }

        rafRef.current = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(rafRef.current);
    }, [onDone]);

    const pct = Math.round(progress * 100);

    return (
        <AnimatePresence>
            {phase !== 'gone' && (
                <motion.div
                    className="splash"
                    initial={{ opacity: 1 }}
                    animate={{ opacity: phase === 'exit' ? 0 : 1 }}
                    transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
                    aria-hidden="true"
                >
                    {/* Background grid lines */}
                    <div className="splash-grid" />

                    {/* Corner decorations */}
                    <span className="splash-corner splash-corner--tl" />
                    <span className="splash-corner splash-corner--tr" />
                    <span className="splash-corner splash-corner--bl" />
                    <span className="splash-corner splash-corner--br" />

                    {/* Center content */}
                    <div className="splash-center">
                        <div className="splash-name">
                            {LETTERS.map((l, i) => (
                                <motion.span
                                    key={l + i}
                                    className="splash-letter"
                                    initial={{ opacity: 0, y: 40, filter: 'blur(12px)' }}
                                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                                    transition={{
                                        duration: 0.6,
                                        delay: 0.1 + i * 0.09,
                                        ease: [0.22, 1, 0.36, 1],
                                    }}
                                >
                                    {l}
                                </motion.span>
                            ))}
                            <span className="splash-sep" aria-hidden="true" />
                            {SURNAME.map((l, i) => (
                                <motion.span
                                    key={l + i + 'b'}
                                    className="splash-letter splash-letter--muted"
                                    initial={{ opacity: 0, y: 40, filter: 'blur(12px)' }}
                                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                                    transition={{
                                        duration: 0.6,
                                        delay: 0.3 + i * 0.09,
                                        ease: [0.22, 1, 0.36, 1],
                                    }}
                                >
                                    {l}
                                </motion.span>
                            ))}
                        </div>

                        <motion.p
                            className="splash-role"
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.75 }}
                        >
                            Full-Stack Developer &amp; UI/UX Designer
                        </motion.p>

                        {/* Animated accent ring */}
                        <motion.div
                            className="splash-ring"
                            initial={{ scale: 0.6, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        />
                    </div>

                    {/* Progress bar */}
                    <div className="splash-bar-wrap">
                        <motion.div
                            className="splash-bar"
                            style={{ scaleX: progress, transformOrigin: 'left' }}
                        />
                    </div>

                    {/* Counter */}
                    <motion.span
                        className="splash-counter"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                    >
                        {String(pct).padStart(2, '0')}
                    </motion.span>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
