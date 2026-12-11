import React, { useEffect, useState, useRef, useMemo } from 'react';
import stageImage from './stage.png';
import logo from './Nppf_logo.png';

// Edit all three systems here.
const systems = [
    { title: 'PF & Pension Management System', organisation: 'National Pension & Provident Fund', chief: 'Hon’ble Chief Guest', honour: 'Guest of Honour', date: '17 December 2026', credit: 'Developed by NPPF' },
    { title: 'Real Estate', organisation: 'National Pension & Provident Fund', chief: 'Hon’ble Chief Guest', honour: 'Guest of Honour', date: '17 December 2026', credit: 'Developed by NPPF' },
    { title: 'Enterprise Resource Planning (ERP)', organisation: 'National Pension & Provident Fund', chief: 'Hon’ble Chief Guest', honour: 'Guest of Honour', date: '17 December 2026', credit: 'Developed by NPPF' }
];

// Must match the closing speed in style.css (.closed-curtain transition, 1.2s)
const CLOSE_MS = 1200;

export default function App() {
    const [index, setIndex] = useState(0);
    const [opened, setOpened] = useState(false);
    const [burst, setBurst] = useState(0);
    const stage = useRef(null);
    const timer = useRef(null);
    const busy = useRef(false);

    const particles = useMemo(() => Array.from({ length: 55 }, (_, i) => ({
        id: i,
        left: i % 2 === 0 ? 5 + Math.random() * 20 : 75 + Math.random() * 20,
        delay: Math.random() * 5,
        duration: 5 + Math.random() * 5,
        drift: (Math.random() - 0.5) * 110,
        size: 7 + Math.random() * 12,
        rotation: 240 + Math.random() * 450,
        kind: i % 4 === 0 ? 'glint' : 'petal'
    })), []);

    const open = () => {
        if (!opened && !busy.current) {
            setOpened(true);
            setBurst(x => x + 1);
        }
    };

    const move = (step) => {
        if (busy.current) return;
        const change = () => setIndex(i => (i + step + systems.length) % systems.length);
        if (!opened) { change(); return; }
        busy.current = true;
        setOpened(false);
        timer.current = setTimeout(() => { change(); busy.current = false; }, CLOSE_MS);
    };

    useEffect(() => () => clearTimeout(timer.current), []);

    useEffect(() => {
        function onKey(e) {
            if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
            if (['Space', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
            if (e.code === 'Space') open();
            else if (e.code === 'ArrowRight') move(1);
            else if (e.code === 'ArrowLeft') move(-1);
            else if (e.key.toLowerCase() === 'r') setOpened(false);
            else if (e.key.toLowerCase() === 'f') {
                if (document.fullscreenElement) document.exitFullscreen();
                else stage.current?.requestFullscreen?.();
            }
        }
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [opened]);

    const s = systems[index];

    return (
        <main className={'stage ' + (opened ? 'opened' : '')} ref={stage} style={{ backgroundImage: `url(${stageImage})` }}>
            <section className="plaque" aria-live="polite">
                <img className="plaque-logo" src={logo} alt="NPPF logo" />
                <div className="plaque-text">
                    <div className="organisation">{s.organisation}</div>
                    <h1>{s.title}</h1>
                    <p className="inaugurated">Inaugurated by</p>
                    <div className="guests">
                        <strong>{s.chief}</strong>
                        <strong>{s.honour}</strong>
                    </div>
                    <p className="date">{s.date}</p>
                    <p className="credit">{s.credit}</p>
                </div>
            </section>

            {opened && (
                <div className="particles" key={burst} aria-hidden="true">
                    {particles.map(p => (
                        <span
                            key={p.id}
                            className={p.kind}
                            style={{
                                left: p.left + '%',
                                width: p.size + 'px',
                                height: p.size * 1.55 + 'px',
                                animationDelay: p.delay + 's',
                                animationDuration: p.duration + 's',
                                '--drift': p.drift + 'px',
                                '--rotation': p.rotation + 'deg'
                            }}
                        />
                    ))}
                </div>
            )}

            <div className="closed-curtain curtain-left" />
            <div className="closed-curtain curtain-right" />

            <div className="corner-controls">
                <button onClick={() => move(-1)} aria-label="Previous system">‹</button>
                <button onClick={() => (opened ? setOpened(false) : open())} aria-label={opened ? 'Close curtains' : 'Open curtains'}>
                    {opened ? 'Close' : 'Open'}
                </button>
                <button onClick={() => move(1)} aria-label="Next system">›</button>
            </div>
        </main>
    );
}